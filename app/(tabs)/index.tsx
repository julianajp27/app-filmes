import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, SafeAreaView, StatusBar, Platform } from 'react-native';

// ATENÇÃO: Mantenha o seu IP correto aqui
const API_URL = 'http://10.0.0.47:3000/api/reviews'; 

export default function App() {
  const [reviews, setReviews] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [nota, setNota] = useState('');
  const [comentario, setComentario] = useState('');
  
  // Novo estado para controlar se estamos criando ou editando
  const [idEditando, setIdEditando] = useState(null);

  const fetchReviews = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error("Erro ao buscar dados: ", error);
      alert("Não foi possível conectar com a API.");
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Função unificada para Salvar (Criar) ou Atualizar (Editar)
  const handleSave = async () => {
    if (!titulo || !nota) {
      alert("Preencha o título e a nota!");
      return;
    }
    
    try {
      if (idEditando) {
        // Se tem ID editando, faz um PUT (Atualizar)
        await fetch(`${API_URL}/${idEditando}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ titulo, nota: parseInt(nota), comentario })
        });
        setIdEditando(null); // Limpa o estado de edição
      } else {
        // Se não tem ID, faz um POST (Criar novo)
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ titulo, nota: parseInt(nota), comentario })
        });
      }
      
      setTitulo(''); 
      setNota(''); 
      setComentario('');
      fetchReviews();
    } catch (error) {
      alert("Erro ao salvar os dados.");
    }
  };

  // Prepara o formulário para edição
  const handleEdit = (item) => {
    setTitulo(item.titulo);
    setNota(item.nota.toString());
    setComentario(item.comentario);
    setIdEditando(item.id);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchReviews();
    } catch (error) {
      alert("Erro ao deletar.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>NETFLUX REVIEWS</Text>
        
        <View style={styles.formContainer}>
          <TextInput 
            placeholder="Título do Filme" 
            placeholderTextColor="#8c8c8c"
            value={titulo} 
            onChangeText={setTitulo} 
            style={styles.input} 
          />
          <TextInput 
            placeholder="Nota (1 a 5)" 
            placeholderTextColor="#8c8c8c"
            value={nota} 
            onChangeText={setNota} 
            keyboardType="numeric" 
            style={styles.input} 
          />
          <TextInput 
            placeholder="Breve comentário" 
            placeholderTextColor="#8c8c8c"
            value={comentario} 
            onChangeText={setComentario} 
            style={[styles.input, { height: 80, textAlignVertical: 'top' }]} 
            multiline
          />
          
          <TouchableOpacity 
            style={[styles.button, idEditando ? styles.buttonEditMode : null]} 
            onPress={handleSave}
          >
            <Text style={styles.buttonText}>
              {idEditando ? "Atualizar Avaliação" : "Salvar Avaliação"}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={reviews}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.movieTitle}>{item.titulo}</Text>
                <Text style={styles.movieRating}>⭐ {item.nota}</Text>
              </View>
              <Text style={styles.comment}>{item.comentario}</Text>
              
              <View style={styles.actionButtons}>
                <TouchableOpacity onPress={() => handleEdit(item)}>
                  <Text style={styles.editText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                  <Text style={styles.deleteText}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#000000', 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  container: { 
    flex: 1, 
    paddingHorizontal: 20,
    paddingTop: 20
  },
  title: { 
    fontSize: 28, 
    fontWeight: '900', 
    color: '#E50914', 
    textAlign: 'center', 
    marginBottom: 25,
    letterSpacing: 1.5
  },
  formContainer: {
    marginBottom: 20
  },
  input: { 
    backgroundColor: '#333333', 
    color: '#ffffff', 
    padding: 15, 
    marginBottom: 12, 
    borderRadius: 6, 
    fontSize: 16 
  },
  button: { 
    backgroundColor: '#E50914', 
    padding: 15, 
    borderRadius: 6, 
    alignItems: 'center', 
    marginTop: 5 
  },
  buttonEditMode: {
    backgroundColor: '#f5c518', // Fica amarelo quando está editando
  },
  buttonText: { 
    color: '#ffffff', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  card: { 
    backgroundColor: '#1a1a1a', 
    padding: 18, 
    marginBottom: 15, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#333333' 
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  movieTitle: { 
    fontWeight: 'bold', 
    fontSize: 18, 
    color: '#ffffff',
    flex: 1
  },
  movieRating: {
    fontSize: 16,
    color: '#f5c518',
    fontWeight: 'bold'
  },
  comment: { 
    color: '#b3b3b3', 
    fontSize: 15,
    lineHeight: 22 
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 15,
    gap: 20 // Dá um espaço entre os botões
  },
  editText: {
    color: '#f5c518', // Amarelo
    fontWeight: 'bold', 
    fontSize: 14
  },
  deleteText: { 
    color: '#E50914', // Vermelho
    fontWeight: 'bold', 
    fontSize: 14
  }
});