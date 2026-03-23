import { all } from 'redux-saga/effects'
import authSagas from './auth/saga'
import productSagas from './product/saga'

import accountSagas from './account/saga';

export default function* rootSaga(getState) {
	yield all([
		authSagas(),
		accountSagas(),
		productSagas(),
	])
}
