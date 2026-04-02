import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { appointments, doctor } from '../constants/data';


const quickAccess = [
  { label: 'Patients', icon: 'people' },
  { label: 'Calendrier', icon: 'calendar' },
];

const HomeScreen = ({ navigation }) => {
  const handleLogout = () => {
    navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bonjour,</Text>
          <Text style={styles.doctorName}>{doctor.name}</Text>
        </View>
        <TouchableOpacity style={styles.notificationBtn}>
          <Ionicons name="notifications-outline" size={26} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color={colors.placeholder} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un patient..."
          placeholderTextColor={colors.placeholder}
          cursorColor={colors.text}
        />
      </View>

      <Text style={styles.sectionTitle}>Rendez-vous du jour</Text>
      {appointments.map((item) => (
        <View key={item.id} style={styles.appointmentCard}>
          <View style={styles.appointmentInfo}>
            <Text style={styles.patientName}>{item.patient}</Text>
            <Text style={styles.appointmentType}>{item.type}</Text>
            <Text style={styles.appointmentTime}>
              <Ionicons name="time-outline" size={14} color={colors.placeholder} />{' '}
              {item.time}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  item.status === 'confirmed' ? '#E6F4EA' : '#FFF3E0',
              },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    item.status === 'confirmed' ? '#34A853' : '#F5A623',
                },
              ]}
            />
            <Text
              style={[
                styles.statusText,
                {
                  color:
                    item.status === 'confirmed' ? '#34A853' : '#F5A623',
                },
              ]}
            >
              {item.status === 'confirmed' ? 'Confirmé' : 'En attente'}
            </Text>
          </View>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Accès rapide</Text>
      <View style={styles.quickGrid}>
        {quickAccess.map((item) => (
          <TouchableOpacity key={item.label} style={styles.quickCard}>
            <Ionicons name={item.icon} size={28} color={colors.primary} />
            <Text style={styles.quickLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: colors.placeholder,
  },
  doctorName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 28,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 14,
  },
  appointmentCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  appointmentInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  appointmentType: {
    fontSize: 13,
    color: colors.placeholder,
    marginTop: 2,
  },
  appointmentTime: {
    fontSize: 13,
    color: colors.placeholder,
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  quickCard: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 22,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  quickLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginTop: 8,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.error,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.error,
    marginLeft: 8,
  },
});

export default HomeScreen;
