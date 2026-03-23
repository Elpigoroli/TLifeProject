import {all, call, fork, put, take, takeEvery} from 'redux-saga/effects';
// import API, {auth, apikey} from '../../constants/api';
const FormData = require('form-data');
const qs = require('qs');
import moment from 'moment';
import 'moment/locale/th';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as util from '../../library/utility';
import {
  MY_CART,
  CREATE_PURCHASE,

} from '../actions';

import {
  createPurchaseFail,
  createPurchaseSuccess,
  getMyCartSuccess
} from './actions';
const demoProducts = [
   {productId:1,productName:'ISO WHEY 5LBS',productCode:'FW0001',productPrice:1200,productPic:'https://i.pinimg.com/1200x/1f/31/b3/1f31b358d5613a852662efdb769f437b.jpg',productShortDesc:'Whey Protein Isolate 5 lbs Build Lean Muscle! เวย์โปรตีนคุณภาพสูง โปรตีนเน้นๆ ต่อสกู๊ป ดูดซึมไว ช่วยเร่งการฟื้นฟูกล้ามเนื้อหลังซ้อม รสชาติอร่อย ละลายง่าย ไม่เป็นก้อน เปลี่ยนรูปร่างให้ปังกว่าเดิม',productUnit:'กระปุก',productStock:10},
    {productId:2,productName:'SUPER CREATINE',productCode:'FW0002',productPrice:600,productPic:'https://i.pinimg.com/736x/ec/0d/1f/ec0d1f037602e16147efb74a8cec5aa1.jpg',productShortDesc:'Creatine Monohydrate 5 lbs Unleash Your Power! ครีเอทีนบริสุทธิ์ ตัวช่วยเพิ่มพละกำลังและการระเบิดพลังกล้ามเนื้อ ช่วยให้ยกได้หนักขึ้น นานขึ้น และลดอาการล้าจากการซ้อมหนัก ทะลายทุกขีดจำกัดเดิมของคุณ',productUnit:'กระปุก',productStock:15},
    {productId:3,productName:'ISO SOY 5LBS',productCode:'FW0003',productPrice:700,productPic:'https://i.pinimg.com/1200x/39/be/d4/39bed43a83107e16331352d73ca2fa32.jpg',productShortDesc:'Soy Protein Isolate 5 lbs โปรตีนสะอาด เพื่อกล้ามเนื้อที่ชัดเจน เวย์โปรตีนเกรดพรีเมียม แคลอรี่ต่ำ ไขมันน้อย ตอบโจทย์คนรักสุขภาพและสายฟิตเนสตัวจริง',productUnit:'กระปุก',productStock:0},
    {productId:4,productName:'WHEY MAX 5LBS',productCode:'FW0004',productPrice:1800,productPic:'https://i.pinimg.com/1200x/a7/fb/3b/a7fb3b89f7b153e927397b3ee6463586.jpg',productShortDesc:'Whey Protein Concentrate 5 lbs Build Lean Muscle! เวย์โปรตีนคุณภาพสูง โปรตีนเน้นๆ ต่อสกู๊ป ดูดซึมไว ช่วยเร่งการฟื้นฟูกล้ามเนื้อหลังซ้อม รสชาติอร่อย ละลายง่าย ไม่เป็นก้อน เปลี่ยนรูปร่างให้ปังกว่าเดิม',productUnit:'กระปุก',productStock:7},
    {productId:5,productName:'ISO WHEY 10LBS',productCode:'FW0005',productPrice:1900,productPic:'https://i.pinimg.com/1200x/19/03/92/190392c65106762c0ebc3a5dd20b3726.jpg',productShortDesc:'Whey Protein Isolate 10 lbs Build Lean Muscle! เวย์โปรตีนคุณภาพสูง โปรตีนเน้นๆ ต่อสกู๊ป ดูดซึมไว ช่วยเร่งการฟื้นฟูกล้ามเนื้อหลังซ้อม รสชาติอร่อย ละลายง่าย ไม่เป็นก้อน เปลี่ยนรูปร่างให้ปังกว่าเดิม',productUnit:'กระปุก',productStock:20},
    {productId:6,productName:'WHEY MAX 10LBS',productCode:'FW0006',productPrice:2500,productPic:'https://i.pinimg.com/1200x/45/e4/7e/45e47efc032142eb97be3d2a73ef9787.jpg',productShortDesc:'Whey Protein Concentrate 10 lbs Build Lean Muscle! เวย์โปรตีนคุณภาพสูง โปรตีนเน้นๆ ต่อสกู๊ป ดูดซึมไว ช่วยเร่งการฟื้นฟูกล้ามเนื้อหลังซ้อม รสชาติอร่อย ละลายง่าย ไม่เป็นก้อน เปลี่ยนรูปร่างให้ปังกว่าเดิม',productUnit:'กระปุก',productStock:4},
    {productId:7,productName:'ISO SOY 10LBS',productCode:'FW0007',productPrice:1100,productPic:'https://i.pinimg.com/1200x/d2/09/67/d20967d1bff301f3e7d565985ff69b01.jpg',productShortDesc:'Whey Protein Isolate 10 lbs โปรตีนสะอาด เพื่อกล้ามเนื้อที่ชัดเจน เวย์โปรตีนเกรดพรีเมียม แคลอรี่ต่ำ ไขมันน้อย ตอบโจทย์คนรักสุขภาพและสายฟิตเนสตัวจริง',productUnit:'กระปุก',productStock:5},
]

function sumPrice(params){
  
    var total = 0
    params.map(e=>{
        var sum = e.productPrice*e.amount
        total = total + sum
    })
    
    return total
    // setSummartPrice(total)
  }

function* getMyCartFetch({payload}){
  const demo = [
   {...demoProducts[0],amount:2},
   {...demoProducts[4],amount:1},
   {...demoProducts[6],amount:3},
  ]

  try{
    yield put(getMyCartSuccess(demo))
  }catch(error){
    yield put(getMyCartFail(error))
  }
  
}

function* createOrderFetch({payload}){
  
  try{
    const params = payload.data
    const res = {
      orderId:'TH000A'+moment(new Date()).unix(),
      orderSummary:sumPrice(params.cart),
      orderItems:params.cart
    }

    console.log('check-orderData',res)

    yield put(createPurchaseSuccess(res))

  }catch(error){
    yield put(createPurchaseFail(error))
  }
}

export function* watchBannerFetch() {
  // yield takeEvery(LOGIN_FETCH, loginRequest)
  yield takeEvery(MY_CART, getMyCartFetch)
  yield takeEvery(CREATE_PURCHASE,createOrderFetch)
}

export default function* rootSaga() {
  yield all([fork(watchBannerFetch)]);
}
