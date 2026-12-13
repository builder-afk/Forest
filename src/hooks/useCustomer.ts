import { useCallback, useEffect, useRef, useState } from 'react';
import * as api from '../utils/accountApi';
import { Account, AccountDetails, AccountError, Bag, CartLine, SignedIn } from '../utils/accountApi';

const GUEST_STORAGE = 'protein-forest-guest';
const EMPTY_BAG: Bag = { cart: [], saved: [] };

export const lineKey = (l: Omit<CartLine, 'quantity'>) =>
  [l.productId, l.flavorId, l.sizeId, l.isSubscription ? 'subscribe' : 'once'].join('|');

function loadGuestBag(): Bag {
  try {
    const stored = JSON.parse(localStorage.getItem(GUEST_STORAGE) || '');
    if (Array.isArray(stored.cart) && Array.isArray(stored.saved)) return { cart: stored.cart, saved: stored.saved };
  } catch {
    // Nothing stored yet, or storage is blocked
  }
  return EMPTY_BAG;
}

function storeGuestBag(bag: Bag) {
  try {
    if (bag.cart.length || bag.saved.length) localStorage.setItem(GUEST_STORAGE, JSON.stringify(bag));
    else localStorage.removeItem(GUEST_STORAGE);
  } catch {
    // Storage is blocked: the cart still works until the page is closed
  }
}

/** Adds what a visitor picked before logging in to what their account already holds. */
function mergeBags(stored: Bag, guest: Bag): Bag {
  const cart = [...stored.cart];
  for (const line of guest.cart) {
    const index = cart.findIndex((l) => lineKey(l) === lineKey(line));
    if (index === -1) cart.unshift(line);
    else cart[index] = { ...cart[index], quantity: Math.max(cart[index].quantity, line.quantity) };
  }
  return { cart: cart.slice(0, 100), saved: [...new Set([...stored.saved, ...guest.saved])].slice(0, 500) };
}

/**
 * The customer and their cart and saved products. Visitors' picks stay in this browser;
 * once they log in, picks are added to the account and kept on the server.
 */
export function useCustomer() {
  const [account, setAccountState] = useState<Account | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [bag, setBagState] = useState<Bag>(loadGuestBag);

  // The latest values, for code that runs after a request finishes
  const accountRef = useRef(account);
  const bagRef = useRef(bag);
  /** The bag as the server last confirmed it. */
  const syncedRef = useRef('');

  const setAccount = (next: Account | null) => {
    accountRef.current = next;
    setAccountState(next);
  };
  const setBag = useCallback((change: Bag | ((prev: Bag) => Bag)) => {
    bagRef.current = typeof change === 'function' ? change(bagRef.current) : change;
    setBagState(bagRef.current);
  }, []);

  const openAccount = useCallback((data: SignedIn, guest: Bag) => {
    syncedRef.current = JSON.stringify(data.bag);
    setAccount(data.account);
    setBag(mergeBags(data.bag, guest));
    storeGuestBag(EMPTY_BAG);
    setStatus('ready');
  }, [setBag]);

  // Leaves nothing of the customer's behind on a shared device
  const closeAccount = useCallback(() => {
    setAccount(null);
    setBag(EMPTY_BAG);
    storeGuestBag(EMPTY_BAG);
    setStatus('ready');
  }, [setBag]);

  const pushBag = useCallback(async (keepalive = false) => {
    const current = accountRef.current;
    const json = JSON.stringify(bagRef.current);
    if (!current || json === syncedRef.current) return;
    try {
      await api.saveBag(current.id, bagRef.current, keepalive);
      if (accountRef.current?.id === current.id) syncedRef.current = json;
    } catch (err) {
      // Logged out elsewhere. Any other problem is retried on the next change or visit.
      if ((err as AccountError).status === 401 && accountRef.current?.id === current.id) closeAccount();
    }
  }, [closeAccount]);

  const refresh = useCallback(async () => {
    if (accountRef.current) await pushBag();
    const before = accountRef.current;
    const bagBefore = JSON.stringify(bagRef.current);
    // The server is missing changes made here, so its copy must not replace them
    if (before && bagBefore !== syncedRef.current) return;
    try {
      const data = await api.fetchAccount();
      // Something changed while waiting, so this answer is out of date
      if (accountRef.current !== before) return;
      if (!data.account) {
        if (before) closeAccount();
        else setStatus('ready');
      } else if (before?.id !== data.account.id) {
        openAccount(data, before ? EMPTY_BAG : bagRef.current);
      } else if (JSON.stringify(bagRef.current) === bagBefore) {
        openAccount(data, EMPTY_BAG);
      }
    } catch {
      setStatus((prev) => (prev === 'loading' ? 'error' : prev));
    }
  }, [closeAccount, openAccount, pushBag]);

  useEffect(() => {
    refresh();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refresh();
      else pushBag(true);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [refresh, pushBag]);

  // Keep every change, in this browser for visitors and on the server for customers
  useEffect(() => {
    if (!account) {
      storeGuestBag(bag);
      return;
    }
    const timer = setTimeout(() => pushBag(), 400);
    return () => clearTimeout(timer);
  }, [bag, account, pushBag]);

  return {
    account,
    accountStatus: status,
    retryAccount: refresh,
    bag,
    setBag,
    signUp: async (name: string, email: string, password: string) => {
      openAccount(await api.signUp(name, email, password), bagRef.current);
    },
    logIn: async (email: string, password: string) => {
      openAccount(await api.logIn(email, password), bagRef.current);
    },
    logOut: async () => {
      await pushBag();
      await api.logOut();
      closeAccount();
    },
    updateAccount: async (details: AccountDetails) => {
      setAccount((await api.saveDetails(details)).account);
    },
    deleteAccount: async (password: string) => {
      await api.deleteAccount(password);
      closeAccount();
    }
  };
}
