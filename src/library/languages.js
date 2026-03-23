import lib from './lib';
import {useState, useEffect} from 'react';
import {connect, useDispatch, useSelector} from 'react-redux';
const phase = [
  {name: 'signin', th: 'เข้าสู่ระบบ', en: 'Sign in'},
  {name: 'tel', th: 'เบอร์โทรศัทพ์', en: 'Phone numbers'},
  {name: 'password', th: 'รหัสผ่าน', en: 'Password'},
  {name: 'forgot-pass', th: 'ลืมรหัสผ่าน', en: 'Forgot password'},
  {
    name: 'signin-quote',
    th: 'Find out how our new application can help you manage booking for your shop',
    en: 'Find out how our new application can help you manage booking for your shop',
  },
  {name: 'signup', th: 'ลงทะเบียน', en: 'Sign up'},
  {
    name: 'nothaveacc',
    th: 'หากยังไม่มีบัญชีกรุณากด',
    en: "Don't have account please",
  },
  {
    name: 'forgot-notice',
    th: 'กรุณากรอกเบอร์โทรศัพท์\nและกดดำเนินการต่อเพื่อขอ OTP',
    en: 'กรุณากรอกเบอร์โทรศัพท์\nและกดดำเนินการต่อเพื่อขอ OTP',
  },
  {
    name: 'pls-inputphone',
    th: 'กรุณากรอกเบอร์โทรศัพท์',
    en: 'Please input phone number',
  },
  {name: 'proceed-next', th: 'ดำเนินการต่อ', en: 'Next'},
  {name: 'otp-head', th: 'กรุณากรอก OTP', en: 'Confirm OTP'},
  {name: 'verify-otp', th: 'ยืนยันรหัส OTP', en: 'Verify'},
  {name: 'lang', th: 'ภาษา', en: 'Language'},
  {name: 'Dashboard', th: 'หน้าแรก', en: 'Dashboard'},
  {name: 'Serie', th: 'ซีรีส์มินิ', en: 'Series'},
  {name: 'Favorite', th: 'รายการของฉัน', en: 'Favorite'},
  {name: 'Profile', th: 'โปรไฟล์', en: 'Profile'},
  {name: 'cate-head', th: 'หมวดหมู่ทั้งหมด', en: 'Categories'},
  {name: 'cate', th: 'หมวดหมู่', en: 'Categories'},
  {name: 'search', th: 'ค้นหา', en: 'Search'},
  {name: 'guest', th: 'ผู้เยี่ยมชม', en: 'GUEST'},
  {name: 'register', th: 'สมัครสมาชิก', en: 'Register'},
  {name: 'reward', th: 'รางวัล', en: 'Reward'},
  {name: 'setting', th: 'ตั้งค่า', en: 'Settings'},
  {name: 'contactus', th: 'ติดต่อเรา', en: 'Contact Us'},
  {name: 'lang-set', th: 'ตั้งค่าภาษา', en: 'Language Setting'},
  {name: 'cate-s', th: 'หมวดหมู่', en: 'Cate'},
  {name: 'all', th: 'ทั้งหมด', en: 'All'},
  {name: 'new-movie', th: 'รายการมาใหม่', en: 'New'},
  {name: 'view-all', th: 'ดูทั้งหมด', en: 'View all'},
  {name: 'popular-movie', th: 'รายการยอดนิยม', en: 'Populars'},
  {name: 'series', th: 'ซีรีส์', en: 'Series'},
  {name: 'ep', th: 'ตอน', en: 'Ep.'},
  {name: 'min', th: 'นาที', en: 'min'},
  {name: 'ss-th', th: 'พากไทย์', en: 'THAI'},
  {name: 'ss-en', th: 'ซับไทย', en: 'CC-TH'},
  {name: 'mid-dot', th: '•', en: '•'},
  {name: 'search-movie', th: 'ค้นหาหนัง', en: 'Search movies'},
  {name: 'trend', th: 'เทรนด์', en: 'Trend'},
  {name: 'search-result', th: 'ผลการค้นหา', en: 'Results'},
  {name: 'notfound', th: 'ไม่พบรายการ', en: 'not found'},
  {name: 'search-tryagain', th: 'ลองค้นหาอีกครั้ง', en: 'please search again'},
  {name: 'account-info', th: 'ข้อมูลบัญชี', en: 'Account Information'},
  {
    name: 'private-policy',
    th: 'นโยบายความเป็นส่วนตัว',
    en: 'Private and Policy',
  },
  {name: 'usage-agreement', th: 'ข้อตกลงการใช้งาน', en: 'Usage Agreement'},
  {name: 'delete-account', th: 'ลบบัญชี', en: 'Delete Account'},
  {name: 'mycoin', th: 'เหรียญของฉัน', en: 'My Coins'},
  {name: 'noti', th: 'แจ้งเตือน', en: 'Notification'},
  {name: 'my-wallet', th: 'กระเป๋าเงินของฉัน', en: 'My Wallet'},
  {name: 'u-coin', th: 'เหรียญ', en: 'Coins'},
  {name: 'u-bonus', th: 'โบนัส', en: 'Bonus'},
  {name: 'topup', th: 'เติมเงิน', en: 'Topup'},
  {name: 'binded', th: 'เชื่อมต่อแล้ว', en: 'Connected'},
  {name: 'logout', th: 'ออกจากระบบ', en: 'Logout'},
  {name: 'give-rating', th: 'ให้คะแนน', en: 'Rate it'},
  {name: 'dislike', th: 'ไม่ถูกใจ', en: 'Dislike'},
  {name: 'like', th: 'ถูกใจ', en: 'Like'},
  {name: 'verylike', th: 'ถูกใจมาก', en: 'Very Like'},
  {name: 'continue-watch', th: 'รับชมต่อ', en: 'Continue'},
  {name: 'detail', th: 'รายละเอียด', en: 'Detail'},
  {name: 'synopsis', th: 'เรื่องย่อ', en: 'Synopsis'},
  {name: 'casting', th: 'นักแสดง', en: 'Casts'},
  {name: 'watchhistory', th: 'ประวัติการเข้าชม', en: 'History'},
  {name: 'delete-account', th: 'ลบบัญชี', en: 'Delete Account'},
  {name: 'later', th: 'ไว้ภายหลัง', en: 'Later'},
  {
    name: 'need-contact-us',
    th: 'ต้องการติดต่อเรา?',
    en: 'Do you need to contach us?',
  },
  {name: 'line', th: 'ไลน์', en: 'LINE'},
  {name: 'email', th: 'อีเมล', en: 'Email'},
  {name: 'cancel', th: 'ยกเลิก', en: 'Cancel'},
  {name: 'cast-movie', th: 'ผลงาน', en: 'Series'},
  {name: 'cast-movie-all', th: 'ผลงานทั้งหมด', en: 'Cast Series'},
  {name: 'coin-balance', th: 'ยอดคงเหลือ', en: 'Balances'},
  {name: 'order', th: 'ซื้อ', en: 'Order'},
  {name: 'bonus', th: 'โบนัส', en: 'Bonus'},
  {name: 'topup-terms', th: 'คำอธิบาย', en: 'Topup Terms'},
  {name: 'price', th: 'ราคา', en: 'Prices'},
  {name: 'baht', th: 'บาท', en: 'THB'},
  {name: 'pack-order-summary', th: 'สรุปรายการ', en: 'Package Summary'},
  {name: 'payment-method', th: 'ช่องทางชำระเงิน', en: 'Payment Methods'},
  {name: 'select-payment', th: 'เลือกช่องทางชำระเงิน', en: 'Select Payment'},
  {
    name: 'have-new-message',
    th: 'คุณได้รับข้อความใหม่',
    en: 'You have new message',
  },
  {name: 'remaining', th: 'คงเหลือ', en: 'Remaining'},
  {name: 'coin-remain', th: 'ยอดคงเหลือ', en: 'Balances'},
  {name: 'adsv-card', th: 'บัตรโฆษณา', en: 'Ads. Card'},
  {name: 'single-ep', th: 'ตอนเดียว', en: 'Single Episode'},
  {name: 'see-adsv', th: 'ดูโฆษณา', en: 'See Ads.'},
  {
    name: 'unlock-concern',
    th: "เมื่อกด 'ปลดล๊อค' ถือว่าคุณได้ยอมรับ",
    en: "When press 'Unlock' that mean you have accepted",
  },
  {name: 'and', th: 'และ', en: 'and'},
  {name: 'free', th: 'ฟรี', en: 'Free'},
  {name: 'of', th: 'ของ', en: 'of'},
  {name: 'unlock-with-ads', th: 'ดูโฆษณาเพื่อปลดล๊อค', en: 'See ads to unlock'},
  {
    name: 'unlock-with-coin',
    th: 'ใช้เหรียญเพื่อปลดล๊อค',
    en: 'Unlock with coins',
  },
  {name: 'history', th: 'ประวัติ', en: 'History'},
  {name: 'use', th: 'ใช้', en: 'Used'},
  {name: 'buy', th: 'ซื้อ', en: 'Purchased'},
  {name: 'freecoin', th: 'เหรียญฟรี', en: 'Free coin'},
  {name: 'exp-date', th: 'หมดอายุ', en: 'Expire date'},
  {name: 'get', th: 'ได้รับ', en: 'Got'},
  {name: 'register-vip', th: 'สมัครสมาชิก VIP', en: 'Register VIP'},
  {name: 'week-card', th: 'บัตรรายสัปดาห์', en: 'Week Card'},
  {
    name: 'week-card-desc',
    th: 'ปลดล๊อคทุกเรื่องใน 7 วัน',
    en: 'Unlock all content for 7 days',
  },
  {name: 'week', th: 'สัปดาห์', en: 'Week'},
  {name: 'renewal', th: 'ต่ออายุ', en: 'Renewal'},
  {name: 'month-card', th: 'บัตรรายเดือน', en: 'Month Card'},
  {
    name: 'month-card-desc',
    th: 'ปลดล๊อคทุกเรื่องใน 30 วัน',
    en: 'Unlock all content for 30 days',
  },
  {name: 'month', th: 'เดือน', en: 'Month'},
  {name: 'year-card', th: 'บัตรรายปี', en: 'Year Card'},
  {
    name: 'year-card-desc',
    th: 'ปลดล๊อคทุกเรื่องใน 365 วัน',
    en: 'Unlock all content for 365 days',
  },
  {name: 'year', th: 'ปี', en: 'Year'},
  {name: 'privillage', th: 'สิทธิพิเศษ', en: 'Privilages'},
  {
    name: 'register-condition',
    th: 'เงื่อนไขการสมัครสมาชิก',
    en: 'Register Conditions',
  },
  {name: 'unlimit-watch', th: 'ดูฟรีไม่จำกัด', en: 'Unlimit Watch'},
  {name: 'quality-fhd', th: 'Full HD', en: 'Full HD Quality'},
  {name: 'no-ads', th: 'ไม่มีโฆษณา', en: 'No Ads'},
  {name: 'expire', th: 'หมดอายุ', en: 'Expire'},
  {
    name: 'vip-card-desc',
    th: 'ปลดล๊อคทุกเรื่องใน',
    en: 'Unlock all content for',
  },
  {name: 'days', th: 'วัน', en: 'days'},
  {
    name: 'pay-success',
    th: 'ทำรายการชำระเงินสำเร็จ',
    en: 'Payment Successfuly',
  },
  {name: 'pay-fail', th: 'ทำรายการชำระเงินไม่สำเร็จ', en: 'Payment Fail'},
  {
    name: 'checkin-getbonus',
    th: 'เช็คอินเพื่อรับโบนัส',
    en: 'Checkin for recieve bonus',
  },
  {
    name: 'checkin-7day',
    th: 'เช็คอินเป็นเวลา 7 วันติดต่อกัน',
    en: 'Checkin for 7 days continuously',
  },
  {name: 'checkin', th: 'เช็คอิน', en: 'CHECK IN'},
  {name: 'sorry', th: 'ขออภัย', en: 'Sorry'},
  {
    name: 'questbonushead',
    th: 'ทำภารกิจเพื่อรับโบนัส',
    en: 'Achieve quest to recive bonus',
  },
  {name: 'goto', th: 'ไปดู', en: 'Go to'},
  {name: 'getit', th: 'รับเลย', en: 'Get it'},
  {name: 'recieved', th: 'รับแล้ว', en: 'Recived'},
  {name: 'unlock', th: 'ปลดล็อค', en: 'Unlock'},
  {name: 'confirm', th: 'ยืนยัน', en: 'Confirm'},
  {
    name: 'confirmdeleteacc',
    th: 'ยืนยันที่จะลบบัญชี',
    en: 'Delete account confirmation',
  },
  {name: 'ok', th: 'ตกลง', en: 'OK'},
  {
    name: 'unlockprevep',
    th: 'กรุณาปลดล็อคตอนก่อนหน้า',
    en: 'Please unlock previous episode before',
  },
  {name: 'non-message', th: 'ยังไม่มีข้อความ', en: 'Not have any messages'},
  {name: 'feed', th: 'ฟีด', en: 'Feed'},
  {name: 'checkin-success', th: 'เช็คอินสำเร็จ', en: 'Checkin Successfuly'},
  {name: 'send-gift', th: 'ส่งของขวัญ', en: 'Send gift'},
  {name: 'character-rank', th: 'อันดับตัวละคร', en: 'Character Rank'},
  {name: 'fc-rank', th: 'อันดับแฟนคลับ', en: 'Fan Club Rank'},
  {name: 'total-rank', th: 'อันดับรวม', en: 'Total Rank'},
  {name: 'weekly-rank', th: 'อันดับประจำสัปดาห์', en: 'Weekly Rank'},
  {name: 'votefor', th: 'เปย์ให้', en: 'Vote for'},
  {
    name: 'send-gift-to-fav',
    th: 'ส่งของขวัญให้ตัวละครที่คุณชื่นชอบ',
    en: 'Send gift to your favorite character',
  },
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
  {name: '', th: '', en: ''},
];

export default function dict(_name) {
  // const settings = useSelector(state=>state.settings);

  // useEffect(()=>{

  //   return(()=>{})
  // },[settings.language]);

  // console.log('check-lang-lib :',lib.lang)
  const result = phase.find(e => e.name === _name);
  // console.log('dict-result: ',result)
  if (result) {
    if (lib.lang === 'th') {
      // console.log('check-lang-lib :',lib.lang,result.th)
      return result.th;
    } else if (lib.lang === 'en') {
      // console.log('check-lang-lib :',lib.lang,result.en)
      return result.en;
      // }else if (lib.lang === 'cn'){
      //     return result.cn
    } else {
      return result.th;
    }
  } else {
    return _name;
  }
}
