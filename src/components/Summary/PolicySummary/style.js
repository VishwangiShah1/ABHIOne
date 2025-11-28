import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  policySummaryContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    marginTop: 10
    // paddingHorizontal: 8,
    // paddingTop: 8,
  },
  policySummaryHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500"
  },
  policyExtraDetails: {
    // marginBottom: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 6,
  },
  policyDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  policyLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginRight: 16,
  },
  policyValue: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  addonsContainer: {
    backgroundColor: '#F9FAFB',
    paddingTop: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginTop: 20
  },
  addonLabel: {
    fontSize: 14,
    // fontWeight: 'bold',
    color: '#797979', 
    marginBottom: 8,
    marginLeft: 12,
    fontWeight: "400"
  },
  chipContainer: {
    flexDirection: 'column', 
    marginLeft: 12,
    marginBottom: 5,
  },
  chip: {
    backgroundColor: '#E6E6E6',
    borderRadius: 19,
    paddingVertical: 4,
    width: 160,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    height: 32
  },
  chipText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: "400"
  },
});

export default styles;
