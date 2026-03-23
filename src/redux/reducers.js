// Imports: Dependencies
import {combineReducers} from 'redux';

// Imports: Reducers
import auths from './auth/reducer';
import products from './product/reducer';
import accounts from './account/reducer';


// Redux: Root Reducer
const rootReducer = combineReducers({
  auths,
  accounts,
  products,
});

// Exports
export default rootReducer;
