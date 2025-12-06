import { StyleSheet } from "react-native";
import { MyColors } from '../../theme/AppTheme';

const DashboardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MyColors.background,
  },
  header: {
    backgroundColor: MyColors.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    color: MyColors.white,
    fontSize: 24,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  headerSubtitle: {
    color: MyColors.white,
    fontSize: 16,
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeContainer: {
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: MyColors.black,
    marginBottom: 10,
  },
  welcomeSubtext: {
    fontSize: 16,
    color: MyColors.darkGray,
  },
  menuContainer: {
    flex: 1,
  },
  menuButton: {
    backgroundColor: MyColors.primary,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuButtonSecondary: {
    backgroundColor: MyColors.secondary,
  },
  menuButtonSuccess: {
    backgroundColor: MyColors.success,
  },
  menuButtonError: {
    backgroundColor: MyColors.error,
  },
  menuButtonText: {
    color: MyColors.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  menuButtonSubtext: {
    color: MyColors.white,
    fontSize: 14,
    opacity: 0.9,
  },
  menuButtonInfo: {
    backgroundColor: '#2196F3',
    opacity: 0.9,
  },
});

export default DashboardStyles;
