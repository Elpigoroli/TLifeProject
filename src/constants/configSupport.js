import * as React from 'react';
import {
  
  Dimensions,
  
} from 'react-native';

import lib from '../library/lib';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window'); 
const iconTH = require('../../assets/Images/call-sup.png')
const iconEN = require('../../assets/Images/call-sup2.png')
const btnIcon = lib.lang === 'th'?iconTH:iconEN

// export const btnIcon = lib.lang === 'th'?iconTH:iconEN 
// export const startX = 
// export const startY = 

export const settingFAB = {
    imageSource:btnIcon,
    renderSize:80,
    x:SCREEN_WIDTH-80,
    y:0,
    touchableOpacityProps:{activeOpacity:1},
    minX:0,
    minY:0,
    maxX:SCREEN_WIDTH,
    maxY:SCREEN_HEIGHT-100,
}
