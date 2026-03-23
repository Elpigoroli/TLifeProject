import {all, call, fork, put, takeEvery} from 'redux-saga/effects';
import API, {auth, apikey} from '../../constants/api';
import * as util from '../../library/utility';
import lib from '../../library/lib';
const FormData = require('form-data');
const qs = require('qs');
import AsyncStorage from '@react-native-async-storage/async-storage';
import {LOGIN_FETCH, MEMBER_INFO, BIND_ACCOUNT, DEL_ACCOUNT} from '../actions';

import {

} from './actions';


export function* watchBannerFetch() {

}

export default function* rootSaga() {
  yield all([fork(watchBannerFetch)]);
}
