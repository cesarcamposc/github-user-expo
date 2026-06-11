import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import { GithubUser } from '../types/github.types';

interface UserCardProps {
    user: GithubUser;
}

const UserCard: React.FC<UserCardProps> = ({user}) => {
  return (
    <View style={styles.card}>
        {/* Avatar*/}
        <Image 
            source={{ uri: user.avatar_url}}
            style={styles.avatar}
            accessibilityLabel={`Avatar de ${user.login}`}
        />
        <View style={styles.infoContainer}>
            {/*Nombre*/}
            <Text style={styles.name}>{user.name ?? user.login}</Text>
            <Text style={styles.username}>{user.login}</Text>
        </View>
        {/*Bio*/}
        {user.bio && (
            <Text style={styles.bio} numberOfLines={2}>{user.bio}</Text>
        )}
        {/*Badges: Repositorios, seguidores, seguidos*/}
        <View style={styles.statsRow}>
            <View style={styles.statItem}>
                <Text style={styles.statValue}>{user.public_repos}</Text>
                <Text style={styles.statLabel}>Repositories</Text>
            </View>
            <View style={styles.statItem}>
                <Text style={styles.statValue}>{user.followers}</Text>
                <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statItem}>
                <Text style={styles.statValue}>{user.following}</Text>
                <Text style={styles.statLabel}>Following</Text>
            </View>
        </View>
    </View>
  )
}

export default UserCard

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
        width: '100%',
        maxWidth: 400,
        alignItems: 'center',
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 16,
    },
    infoContainer: {
        alignItems: 'center',
        marginBottom: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    username: {
        fontSize: 16,
        color: '#6b7280',
        marginTop: 4,
    },
    bio: {
        fontSize: 14,
        color: '#4b5563',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    statLabel: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
})