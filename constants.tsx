
import { QuizQuestion, MaterialSection } from './types';

export const APP_AUTHOR = "Vania Agatha Manggar Sari";

export const MATERIAL_DATA: MaterialSection[] = [
  {
    title: "Konsep Laju Reaksi",
    content: [
      "Laju reaksi kimia adalah perubahan konsentrasi pereaksi atau produk dalam suatu satuan waktu.",
      "Dinyatakan sebagai laju berkurangnya konsentrasi pereaksi (reaktan) atau bertambahnya konsentrasi hasil reaksi (produk) per satuan waktu.",
      "Secara matematis: V = -Δ[R]/Δt atau V = +Δ[P]/Δt"
    ]
  },
  {
    title: "Persamaan Laju Reaksi",
    content: [
      "Laju reaksi dipengaruhi oleh konsentrasi pereaksi. Hubungan ini dinyatakan dalam persamaan laju reaksi.",
      "Untuk reaksi: p A + q B → r C + s D",
      "Persamaan lajunya adalah: V = k [A]^x [B]^y",
      "Di mana k adalah konstanta laju, x adalah orde reaksi terhadap A, dan y adalah orde reaksi terhadap B."
    ]
  },
  {
    title: "Orde Reaksi",
    content: [
      "Orde Nol: Laju reaksi tidak bergantung pada konsentrasi pereaksi. Grafiknya berupa garis lurus horizontal.",
      "Orde Satu: Laju reaksi berbanding lurus dengan konsentrasi pereaksi. Grafiknya berupa garis miring lurus (linear).",
      "Orde Dua: Laju reaksi berubah secara kuadrat terhadap konsentrasi pereaksi. Grafiknya berupa kurva parabola."
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Manakah pernyataan yang paling tepat mengenai laju reaksi?",
    options: [
      "Kecepatan penambahan konsentrasi reaktan per satuan waktu",
      "Kecepatan pengurangan konsentrasi produk per satuan waktu",
      "Kecepatan pengurangan konsentrasi reaktan atau penambahan konsentrasi produk per satuan waktu",
      "Satu-satunya faktor yang mempengaruhi adalah suhu",
      "Hanya terjadi pada zat cair saja"
    ],
    correctAnswer: 2,
    explanation: "Laju reaksi didefinisikan sebagai laju berkurangnya konsentrasi reaktan atau bertambahnya konsentrasi produk dalam satu satuan waktu."
  },
  {
    id: 2,
    question: "Jika konsentrasi reaktan dinaikkan dua kali dan laju reaksi menjadi empat kali lipat, maka orde reaksinya adalah...",
    options: ["0", "1", "2", "3", "0.5"],
    correctAnswer: 2,
    explanation: "Jika laju (V) naik 4 kali saat konsentrasi naik 2 kali, maka 2^x = 4, sehingga x = 2 (Orde Dua)."
  },
  {
    id: 3,
    question: "Satuan dari konstanta laju reaksi (k) pada orde satu adalah...",
    options: ["M/s", "s⁻¹", "M⁻¹s⁻¹", "M⁻²s⁻¹", "M.s"],
    correctAnswer: 1,
    explanation: "Untuk orde satu: V = k[A]^1 => M/s = k * M => k = s⁻¹."
  }
];
