import { StyleSheet } from "react-native";
import { MyColors } from '../../theme/AppTheme';

const ClientsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MyColors.background,
  },
  header: {
    backgroundColor: MyColors.primary,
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
  addButton: {
    backgroundColor: MyColors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: {
    color: MyColors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  clientCard: {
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
  clientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: MyColors.black,
    marginBottom: 5,
  },
  clientInfo: {
    fontSize: 14,
    color: MyColors.darkGray,
    marginBottom: 3,
  },
  clientActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  actionButton: {
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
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

export default ClientsStyles;
