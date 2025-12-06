import { StyleSheet } from "react-native";
import { MyColors } from '../../theme/AppTheme';

const InventoryStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MyColors.background,
  },
  header: {
    backgroundColor: MyColors.secondary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: MyColors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    color: MyColors.white,
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: MyColors.black,
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: MyColors.darkGray,
    marginBottom: 20,
  },
  categoryCard: {
    backgroundColor: MyColors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: MyColors.black,
    marginBottom: 5,
  },
  categoryDescription: {
    fontSize: 14,
    color: MyColors.darkGray,
    marginBottom: 5,
  },
  categoryDate: {
    fontSize: 12,
    color: MyColors.gray,
    marginBottom: 10,
  },
  categoryActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
    minWidth: 40,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: MyColors.primary,
  },
  deleteButton: {
    backgroundColor: MyColors.error,
  },
  actionButtonText: {
    color: MyColors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  newCategoryCard: {
    backgroundColor: MyColors.white,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  newCategoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: MyColors.black,
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 15,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: MyColors.gray,
    paddingVertical: 10,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    backgroundColor: MyColors.gray,
    padding: 12,
    borderRadius: 8,
    flex: 0.45,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: MyColors.primary,
    padding: 12,
    borderRadius: 8,
    flex: 0.45,
    alignItems: 'center',
  },
  buttonText: {
    color: MyColors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: MyColors.darkGray,
    textAlign: 'center',
  },
});

export default InventoryStyles;
