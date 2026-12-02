
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
} from 'react-native';

type Categorie = 'Cours' | 'Transport' | 'Vie';

type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};

const depensesInitiales: Depense[] = [
  {
    id: 1,
    libelle: 'Cahier',
    montant: 35,
    categorie: 'Cours',
    validee: true,
  },
  {
    id: 2,
    libelle: 'Transport',
    montant: 20,
    categorie: 'Transport',
    validee: false,
  },
  {
    id: 3,
    libelle: 'Livre',
    montant: 120,
    categorie: 'Cours',
    validee: true,
  },
  {
    id: 4,
    libelle: 'Café',
    montant: 15,
    categorie: 'Vie',
    validee: false,
  },
];

export default function App() {
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');
  const [message, setMessage] = useState('');
  const [depenses, setDepenses] = useState<Depense[]>(depensesInitiales);
  const [nextId, setNextId] = useState(5);
  const [idModification, setIdModification] = useState<number | null>(null);
  const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes');


function modifier(depense: Depense) {
  setIdModification(depense.id);
  setLibelle(depense.libelle);
  setMontant(String(depense.montant));
  setCategorie(depense.categorie);
  setMessage('');
}
function ajouter() {
  const nom = libelle.trim();
  const prix = montant.trim().replace(',', '.');

  if (nom === '') {
    setMessage('Veuillez saisir un libellé.');
    return;
  }

  if (!/^\d+(\.\d{1,2})?$/.test(prix)) {
    setMessage('Montant invalide. Maximum 2 décimales.');
    return;
  }

  const valeur = Number(prix);

  if (valeur <= 0) {
    setMessage('Le montant doit être supérieur à zéro.');
    return;
  }
  if (idModification !== null) {
  setDepenses(avant =>
    avant.map(depense =>
      depense.id === idModification
        ? {
            ...depense,
            libelle: nom,
            montant: valeur,
            categorie: categorie,
          }
        : depense
    )
  );

  setIdModification(null);
  setLibelle('');
  setMontant('');
  setCategorie('Cours');
  setMessage('');
  return;
}

  const nouvelleDepense: Depense = {
    id: nextId,
    libelle: nom,
    montant: valeur,
    categorie: categorie,
    validee: false,
  };


  setDepenses(avant => [...avant, nouvelleDepense]);


  setNextId(avant => avant + 1);


  setLibelle('');
  setMontant('');
  setCategorie('Cours');
  setMessage('');
}

  const nombreDepenses = depenses.length;

const total = depenses.reduce(
  (somme, depense) => somme + depense.montant,
  0
);

const totalValide = depenses
  .filter(depense => depense.validee)
  .reduce((somme, depense) => somme + depense.montant, 0);

const totalAttente = depenses
  .filter(depense => !depense.validee)
  .reduce((somme, depense) => somme + depense.montant, 0);

const budget = 200;
  const difference = budget - total;
  const depensesAffichees =
  filtre === 'Toutes'
    ? depenses
    : depenses.filter(depense => !depense.validee);
function supprimer(id: number) {
  setDepenses(avant =>
    avant.filter(depense => depense.id !== id)
  );

  if (idModification === id) {
    setIdModification(null);
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setMessage('');
  }
}
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusBudget</Text>
      <Text>Nombre de dépenses : {nombreDepenses}</Text>
<Text>Total : {total} MAD</Text>
<Text>Montant validé : {totalValide} MAD</Text>
<Text>Montant en attente : {totalAttente} MAD</Text>

<Text>
  {difference >= 0
    ? `Budget restant : ${difference} MAD`
    : `Budget dépassé de ${Math.abs(difference)} MAD`}
</Text>

      <TextInput
        style={styles.input}
        placeholder="Libellé"
        value={libelle}
        onChangeText={setLibelle}
      />

      <TextInput
        style={styles.input}
        placeholder="Montant"
        value={montant}
        onChangeText={setMontant}
        keyboardType="decimal-pad"
      />

      <Text>Catégorie : {categorie}</Text>

      <View style={styles.categories}>
        <Pressable onPress={() => setCategorie('Cours')}>
          <Text>Cours</Text>
        </Pressable>

        <Pressable onPress={() => setCategorie('Transport')}>
          <Text>Transport</Text>
        </Pressable>

        <Pressable onPress={() => setCategorie('Vie')}>
          <Text>Vie</Text>
        </Pressable>
      </View>

      <Text>{message}</Text>
      <Pressable style={styles.button} onPress={ajouter}>
      <Text style={styles.buttonText}>
          {idModification !== null ? 'Enregistrer' : 'Ajouter'}
      </Text>
      </Pressable>
      <View style={styles.categories}>
  <Pressable onPress={() => setFiltre('Toutes')}>
    <Text>Toutes</Text>
  </Pressable>

  <Pressable onPress={() => setFiltre('En attente')}>
    <Text>En attente</Text>
  </Pressable>
</View>
       {idModification !== null && (
              <Pressable
                style={styles.AnnulerButton}
    onPress={() => {
      setIdModification(null);
      setLibelle('');
      setMontant('');
      setCategorie('Cours');
      setMessage('');
    }}
  >
    <Text style={styles.buttonText}>Annuler</Text>
  </Pressable>
 )}
<FlatList
  style={{ width: '100%' }}
  data={depensesAffichees}
  keyExtractor={item => item.id.toString()}
  ListEmptyComponent={<Text>Aucune dépense disponible.</Text>}
        renderItem={({ item }) => (
    
    <View style={styles.card}>
      <Text>{item.libelle} : {item.montant} MAD</Text>
      <Text>Catégorie : {item.categorie}</Text>
      <Text>{item.validee ? 'Validée' : 'En attente'}</Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          setDepenses(avant =>
            avant.map(depense =>
              depense.id === item.id
                ? { ...depense, validee: !depense.validee }
                : depense
            )
          )
        }
      >
        <Text style={styles.buttonText}>
          {item.validee ? 'Remettre en attente' : 'Valider'}
              </Text>
              
            </Pressable>
            <Pressable style={styles.ModifierButton} onPress={() => modifier(item)}>
                <Text style={styles.buttonText}>Modifier</Text>
            </Pressable>

      <Pressable
        style={styles.deleteButton}
        onPress={() => supprimer(item.id)}
      >
        <Text style={styles.buttonText}>Supprimer</Text>
            </Pressable>
      
)
    </View>
  )}
/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
  },
  categories: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 15,
  },
  button: {
  backgroundColor: '#01460fe4',
  padding: 14,
  borderRadius: 8,
  marginTop: 15,
  width: '100%',
  alignItems: 'center',
},
buttonText: {
  color: '#fff',
  fontWeight: 'bold',
  },
card: {
  width: '100%',
  padding: 15,
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 8,
  marginTop: 12,
},
deleteButton: {
  backgroundColor: '#0800eb',
  padding: 12,
  borderRadius: 8,
  marginTop: 10,
  alignItems: 'center',
  },
  ModifierButton: {
    backgroundColor: '#e50606',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  AnnulerButton: {
    backgroundColor: '#414011c8',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

});
