import UserCard from "../components/UserCard";
import { Text, View, StyleSheet, ActivityIndicator, Pressable, TextInput, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useGithubUser } from "../hooks/useGithubUser";
import { useState } from "react";

export default function Index() {
  const [username, setUsername] = useState<string>('');
  const { data, status, searchUser } = useGithubUser(username);

  //función para manejar la búsqueda
  const handleSearch = async (): Promise<void> => {
    if (!username.trim()) return;
    await searchUser(username);
    setUsername('');
  };
 

  return (
    <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Titulo */}
        <Text style={styles.title}>Github Profile Viewer</Text>
        {/* Search bar */}

        {/* Error handling UI*/}
        {status === 'error' && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorIcon}>❌</Text>
            <Text style={styles.errorText}>Error al buscar el usuario</Text>
          </View>
        )}
        {/* Loading UI*/}
        {status === 'loading' && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0d1a26" />
            <Text style={styles.loadingText}>Buscando usuario...</Text>
          </View>
        )}
        {/* Profile Card UI*/}
        {status === 'success' && data && (
          <UserCard user={data} />
        )}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Search github user"
            value={username}
            onChangeText={setUsername}
          />
          {/* Search button*/}
          <Pressable 
            style={styles.searchButton}
            onPress={handleSearch}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.searchButtonText}>Search</Text>
            )}
            </Pressable>
          </View>
      </ScrollView>
      
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0d1a26',
    marginBottom: 32,
    textAlign: 'center',
  },
  searchContainer: {
    width: '100%',
    maxWidth: 400,
    marginTop: 20,
    marginBottom: 24,
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    flex: 1,
    height: 56,
    borderColor: '#d1d5db',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#0d1a26',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    shadowColor: '#0d1a26',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  errorContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    backgroundColor: '#fef2f2',
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#fca5a5',
    width: '100%',
    maxWidth: 400,
  },
  errorIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#dc2626',
    fontWeight: '600',
    textAlign: 'center',
  },  
});
