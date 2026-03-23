import {
	GET_PRODUCT,
	GET_PRODUCT_SUCCESS,
	GET_PRODUCT_FAIL,
	GET_PRODUCT_DETAIL,
	GET_PRODUCT_DETAIL_SUCCESS,
	GET_PRODUCT_DETAIL_FAIL,



} from '../actions';

export const getProduct = (data) => ({
	type: GET_PRODUCT,
	payload: { data }
})

export const getProductSuccess = (result) => ({
	type: GET_PRODUCT_SUCCESS,
	payload: { result }
})

export const getProductFail = (error) => ({
	type: GET_PRODUCT_FAIL,
	payload: { error }
})

export const getProductDetail = (data) => ({
	type: GET_PRODUCT_DETAIL,
	payload: { data }
})

export const getProductDetailSuccess = (result) => ({
	type: GET_PRODUCT_DETAIL_SUCCESS,
	payload: { result }
})

export const getProductDetailFail = (error) => ({
	type: GET_PRODUCT_DETAIL_FAIL,
	payload: { error }
})



