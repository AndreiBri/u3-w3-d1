import "./App.css";

function App() {
  return (
    <>
      {/* 1) Quali sono i tipi primitivi principali in TypeScript?

I principali sono: string, number, boolean, null, undefined, symbol e bigint.

2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

let nome: string = "Mario";
let eta: number = 25;
let stoStudiandoTS: boolean = true;


3) Tipizza il parametro della seguente funzione:

const greet = (name) => {  return "Ciao " + name }

const greet = (name: string) => {
  return "Ciao " + name;
}


4) Specifica il tipo di ritorno della seguente funzione:

const sum = (a: number, b: number):number  => {  return a + b }

5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const prezzoConIVA = (prezzo: number): number => {
  return prezzo * 1.22;
}


6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const lunghezzaTotale = (a: string, b: string): number => {
  return (a + b).length;
}


7) Cos'è un Type Union e come si scrive?

È un tipo che può avere più forme possibili.

let id: string | number;

8) Crea una variabile che possa contenere un numero, null o undefined.

let valore: number | null | undefined;

9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

type Giorno =
  | "Lunedì"
  | "Martedì"
  | "Mercoledì"
  | "Giovedì"
  | "Venerdì"
  | "Sabato"
  | "Domenica";

10) Tipizza il seguente array di numeri nei due modi possibili:

const numbers = [1, 2, 3]

const numbers: number[] = [1, 2, 3];

const numbers: Array<number> = [1, 2, 3];

11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

let dati: [string, string, string, number, number] =
  ["a", "b", "c", 1, 2];

12) Qual è la differenza tra type e interface?

interface: si usa soprattutto per descrivere oggetti e può essere estesa facilmente.

type: è più flessibile, può descrivere anche union, tuple, primitive ecc.

13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

interface Persona {
  firstname: string;
  lastname: string;
  age: number;
}

14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface User {
  email: string;
  telefono?: string;
}

15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

interface Studente {
  nome: string;
  voto: number;
}

const studenti: Studente[] = [
  { nome: "Luca", voto: 28 },
  { nome: "Anna", voto: 30 },
  { nome: "Marco", voto: 25 }
];

16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

interface Veicolo {
  marca: string;
  anno: number;
}

interface Auto extends Veicolo {
  porte: number;
}

17) Crea un oggetto che implementi l'interfaccia Auto.

const miaAuto: Auto = {
  marca: "Fiat",
  anno: 2020,
  porte: 5
};

18) Cosa sono i Generics in TypeScript?

19) È possibile avere più tipi generici in un'interfaccia?

20) Crea un'interfaccia generica per una risposta API.*/}
    </>
  );
}

export default App;
