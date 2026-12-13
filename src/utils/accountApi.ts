export interface Address {
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface AccountDetails {
  name: string;
  phone: string;
  address: Address;
}

export interface Account extends AccountDetails {
  id: string;
  email: string;
  /** Can see and manage every order in the store. */
  isOwner: boolean;
  createdAt: string;
}

/** A cart line as it is stored: only ids, so prices always come from the current catalog. */
export interface CartLine {
  productId: string;
  flavorId: string;
  sizeId: string;
  quantity: number;
  isSubscription: boolean;
}

/** What follows a customer between devices. */
export interface Bag {
  cart: CartLine[];
  saved: string[];
}

export interface SignedIn {
  account: Account;
  bag: Bag;
}

export class AccountError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/** Sends a request to the server. Problems come back as an AccountError with a message to show. */
export async function apiRequest<T>(
  method: string,
  path: string,
  body?: unknown,
  { keepalive = false, headers = {} }: { keepalive?: boolean; headers?: Record<string, string> } = {}
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method,
      keepalive,
      headers: method === 'GET' ? headers : { 'Content-Type': 'application/json', ...headers },
      body: method === 'GET' ? undefined : JSON.stringify(body ?? {})
    });
  } catch {
    throw new AccountError("Can't reach the server. Check your connection and try again.", 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new AccountError(data?.error || "The server isn't responding. Please try again.", res.status);
  }
  return data as T;
}

const request = <T>(method: string, path = '', body?: unknown, keepalive = false) =>
  apiRequest<T>(method, `/account${path}`, body, { keepalive });

export const fetchAccount = () => request<SignedIn | { account: null }>('GET');
export const signUp = (name: string, email: string, password: string) =>
  request<SignedIn>('POST', '/signup', { name, email, password });
export const logIn = (email: string, password: string) => request<SignedIn>('POST', '/login', { email, password });
export const logOut = () => request<{ account: null }>('POST', '/logout');
export const saveDetails = (details: AccountDetails) => request<SignedIn>('PATCH', '', details);
export const saveBag = (accountId: string, bag: Bag, keepalive = false) =>
  request<SignedIn>('PUT', '/bag', { accountId, ...bag }, keepalive);
export const changePassword = (currentPassword: string, newPassword: string) =>
  request<SignedIn>('POST', '/password', { currentPassword, newPassword });
export const deleteAccount = (password: string) => request<{ account: null }>('DELETE', '', { password });
