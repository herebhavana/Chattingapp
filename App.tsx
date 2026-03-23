import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState<'login' | 'home' | 'chat'>('login');
  const [username, setUsername] = useState('');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([]);

  // LOGIN
  const handleLogin = () => {
    if (username.trim() === '') return;
    setScreen('home');
  };

  // SEND MESSAGE
  const sendMessage = () => {
    if (input.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      text: input,
      user: username,
    };

    setMessages([newMessage, ...messages]);
    setInput('');
  };

  // 🔐 LOGIN SCREEN
  if (screen === 'login') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Student Chat App</Text>

        <TextInput
          placeholder="Enter Username"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🏠 HOME SCREEN
  if (screen === 'home') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Welcome {username}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen('chat')}
        >
          <Text style={styles.buttonText}>Go to Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'gray', marginTop: 10 }]}
          onPress={() => setScreen('login')}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 💬 CHAT SCREEN
  return (
    <View style={styles.chatContainer}>
      <Text style={styles.header}>Chat - {username}</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        style={{ flex: 1 }}
        inverted
        renderItem={({ item }) => (
          <View style={styles.messageBox}>
            <Text style={styles.messageUser}>{item.user}</Text>
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Type message..."
          value={input}
          onChangeText={setInput}
          style={styles.chatInput}
        />

        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.button, { marginTop: 10 }]}
        onPress={() => setScreen('home')}
      >
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  chatContainer: {
    flex: 1,
    padding: 10,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: 'bold',
  },
  header: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  messageBox: {
    backgroundColor: '#e3f2fd',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  messageUser: {
    fontWeight: 'bold',
  },
  messageText: {
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginRight: 5,
  },
  sendBtn: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 8,
  },
  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});