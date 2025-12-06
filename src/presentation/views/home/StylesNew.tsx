import { StyleSheet } from "react-native";

const HomeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B35',
  },
  imageBackground: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
    bottom: 120,
  },
  logoContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 50,
    alignItems: 'center',
  },
  logoImage: {
    width: 100,
    height: 100,
  },
  logoText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 24,
    marginTop: 10,
    fontWeight: 'bold',
  },
  form: {
    width: '100%',
    minHeight: 400,
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    maxWidth: 500,
    alignSelf: 'center',
  },
  formText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  formIcon: {
    width: 25,
    height: 25,
    marginTop: 5,
  },
  formInput: {
    flexDirection: 'row',
    marginTop: 30,
  },
  formTextInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#AAAAAA',
    marginLeft: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  formRegister: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    alignItems: 'center',
  },
  formRegisterLabel: {
    fontSize: 16,
    color: '#666',
  },
  formRegisterText: {
    fontStyle: 'italic',
    color: '#FF6B35',
    borderBottomWidth: 1,
    borderBottomColor: '#FF6B35',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  },
});

export default HomeStyles;
