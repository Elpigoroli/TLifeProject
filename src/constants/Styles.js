import {Dimensions, Platform} from 'react-native';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const width = SCREEN_WIDTH * 0.88;
const widthp = '88%'
const sideWidth = SCREEN_WIDTH * 0.06;
const sideWidthp = '6%';
const padS = '6%'; // paddingSide (Left or Right)
const padH = '6%'; // paddingHorizontal
const ddBtm = Platform.OS === 'ios' ? 0 : 7.5;
const rowCenter = {flexDirection: 'row', alignItems: 'center'};
const center = {alignItems: 'center', justifyContent: 'center'};

export default {
  width,
  widthp,
  sideWidth,
  sideWidthp,
  padS,
  padH,
  ddBtm,
  rowCenter,
  center,
};
