import {
  LOGIN_FETCH,
  LOGIN_FETCH_SUCCESS,
  LOGIN_FETCH_FAIL,
  MEMBER_INFO,
  MEMBER_INFO_SUCCESS,
  MEMBER_INFO_FAIL,
  SET_TOKEN,
  BIND_ACCOUNT,
  BIND_ACCOUNT_SUCCESS,
  BIND_ACCOUNT_FAIL,
  DEL_ACCOUNT,
  DEL_ACCOUNT_SUCCESS,
  DEL_ACCOUNT_FAIL,
} from '../actions';

export const loginFetch = data => ({
  type: LOGIN_FETCH,
  payload: {data},
});
export const loginFetchSuccess = result => ({
  type: LOGIN_FETCH_SUCCESS,
  payload: {result},
});
export const loginFetchFail = error => ({
  type: LOGIN_FETCH_FAIL,
  payload: {error},
});

export const getMemberInfo = data => ({
  type: MEMBER_INFO,
  payload: {data},
});

export const getMemberInfoSuccess = result => ({
  type: MEMBER_INFO_SUCCESS,
  payload: {result},
});

export const getMemberInfoFail = error => ({
  type: MEMBER_INFO_FAIL,
  payload: {error},
});

export const setToken = data => ({
  type: SET_TOKEN,
  payload: {data},
});

export const bindAccount = data => ({
  type: BIND_ACCOUNT,
  payload: {data},
});

export const bindAccountSuccess = result => ({
  type: BIND_ACCOUNT_SUCCESS,
  payload: {result},
});

export const bindAccountFail = error => ({
  type: BIND_ACCOUNT_FAIL,
  payload: {error},
});

export const deleteAccount = data => ({
  type: DEL_ACCOUNT,
  payload: {data},
});

export const deleteAccountSuccess = result => ({
  type: DEL_ACCOUNT_SUCCESS,
  payload: {result},
});

export const deleteAccountFail = error => ({
  type: DEL_ACCOUNT_FAIL,
  payload: {error},
});
