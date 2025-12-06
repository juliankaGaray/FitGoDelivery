import { StyleSheet } from "react-native";

const HomeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B35', // Naranja como en las imágenes
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  imageBackground: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
    bottom: 120,
  },
  logoContainer: {
    position: 'absolute' as const,
    alignSelf: 'center' as const,
    top: 50,
    alignItems: 'center' as const,
  },
  logoImage: {
    width: 100,
    height: 100,
  },
  logoText: {
    color: 'white',
    textAlign: 'center' as const,
    fontSize: 24,
    marginTop: 10,
    fontWeight: 'bold' as const,
  },
  form: {
    width: '100%',
    minHeight: 400,
    backgroundColor: 'white',
    position: 'absolute' as const,
    bottom: 0,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    maxWidth: 500,
    alignSelf: 'center' as const,
  },
  formText: {
    fontWeight: 'bold' as const,
    fontSize: 20,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center' as const,
  },
  formIcon: {
    width: 25,
    height: 25,
    marginTop: 5,
  },
  formInput: {
    flexDirection: 'row' as const,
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
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    marginTop: 20,
    alignItems: 'center' as const,
  },
  formRegisterLabel: {
    fontSize: 16,
    color: '#666',
  },
  formRegisterText: {
    fontStyle: 'italic' as const,
    color: '#FF6B35',
    borderBottomWidth: 1,
    borderBottomColor: '#FF6B35',
    fontWeight: 'bold' as const,
    marginLeft: 10,
    fontSize: 16,
  },
});

export default HomeStyles;
