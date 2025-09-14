import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 32,
    left: -20,
    position: 'relative',
    color: '#353635'
  },

  stepContainer: {
    gap: 20,
    marginBottom: 8,
    paddingHorizontal: 16,
  },

  inputContainer: {
    marginBottom: 16,
  },

  username: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },

  labelActive: {
    color: '#007AFF',
    fontSize: 14,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderWidth: 2,
    borderColor: '#E5E5E7',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 4,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  inputWrapperFocused: {
    borderColor: '#007AFF',
    ...Platform.select({
      ios: {
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  inputIcon: {
    marginLeft: 12,
    marginRight: 8,
  },


  textInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#333',
    paddingRight: 12,
  },

  loginButton: {
    height: 50,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        elevation: 5,
      },
    }),
  },

  loginButtonDisabled: {
    backgroundColor: '#C7C7CC',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  register: {
     fontSize: 15,
     color: '#545557',
     fontWeight: 'bold'

  },

  hyperlink: {
   marginTop: 7,
   color: '#47784e',
   fontWeight: 'bold',

  },

  profileImage: {
    height: 178,
    width: 290,
    bottom: 0,
    left: -10,
    position: 'absolute',
  },
});


export default styles;