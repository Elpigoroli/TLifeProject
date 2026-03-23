import * as React from 'react';
import {
  Alert,
  BackHandler,
  Dimensions,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from 'react-native';
import {connect} from 'react-redux';
import {
  
} from '../../redux/actions';

import lib from '../../library/lib';
import dict from '../../library/languages';
import * as util from '../../library/utility'; 

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

class Template extends React.Component {
  inputEmail = '';
  inputPass = '';
  constructor(props) {
    super(props);
    this.state = {
     
   
    };
    this.navigate = this.props.navigation.navigate;
  }
  
  componentDidMount() {
    Platform.OS === 'android'
    ? (this.backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => this.backAction(),
      ))
    : null;
  }
  
  async UNSAFE_componentWillReceiveProps(nextProps) {
  
  }
  
  componentWillUnmount() {
  
  }

  

  async backAction() {
   
  }

  async testPress(){
    
  }

  render() {
   
    return (
        <View style={styles.container}>
            <Text style = {styles.mainText}>
                Template
            </Text>
        </View>
      
    );
  }
}

Template.navigationOptions = {
  header: null,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: '#FFF',
    alignItems:'center',
    // justifyContent:'center'
  },
  mainText:{
    fontFamily:lib.mainFont,
    fontSize:18,
    color:'#FFF'
  }
  
});

const mapStateToProps = ({}) => {
 
  return {
    
  };
};

export default connect(mapStateToProps, {
  
})(Template);
