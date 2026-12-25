"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    nomEnfant: "",
    prenomEnfant: "",
    age: "",
    nomParent: "",
    prenomParent: "",
    email: "",
    telephone: "",
    adresse: "",
    niveau: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Fonction pour calculer l'année académique basée sur le 31 juillet
  const getAcademicYear = (): string => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-11 (0 = janvier, 6 = juillet)
    const currentDay = now.getDate();

    // Si on est en août ou après (mois >= 7), ou si on est le 1er août ou après
    if (currentMonth > 6 || (currentMonth === 6 && currentDay >= 1)) {
      return `${currentYear}/${currentYear + 1}`;
    } else {
      return `${currentYear - 1}/${currentYear}`;
    }
  };

  // Fonction pour capitaliser la première lettre de chaque mot
  const capitalize = (text: string): string => {
    return text
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  // Fonction pour générer le PDF
  const generatePDF = async () => {
    const academicYear = getAcademicYear();

    try {
      // Chargé à la demande : jsPDF est lourd et ne sert qu'au téléchargement.
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      let currentY = 20;

      // ---- Titre ----
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(16);
      doc.text(`Fiche de renseignement de la rentrée ${academicYear}`, 105, currentY, { align: "center" });

      currentY += 10;
      doc.setFontSize(12);
      doc.setFont("Helvetica", "bold");

      // ---- Message ----
      doc.text(`Chers parents, Assalamou alaykoum,`, 10, currentY);

      currentY += 7;
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(11);

      const text1 = `Une nouvelle année débute et c'est avec un grand plaisir, par la grâce d'Allah, que nous accueillons vos enfants.`;
      const splitText1 = doc.splitTextToSize(text1, 190);
      doc.text(splitText1, 10, currentY);
      currentY += splitText1.length * 4.5;

      currentY += 2;
      const text2 = `Comme l'année dernière, nous organiserons une rencontre avec les parents afin de lancer cette nouvelle année scolaire. Lors de cette réunion, nous rappellerons le règlement intérieur, présenterons le déroulement de l'année et répondrons à l'ensemble de vos questions.`;
      const splitText2 = doc.splitTextToSize(text2, 190);
      doc.text(splitText2, 10, currentY);
      currentY += splitText2.length * 4.5;

      currentY += 2;
      const text3 = `À cette occasion, nous récupérerons les fiches de renseignements pour les nouveaux élèves, ainsi qu'une première partie de la cotisation, d'un montant de 30 € par famille. La date de la réunion vous sera communiquée très prochainement et votre présence est donc vivement recommandée. Djazak'Allah kheyr.`;
      const splitText3 = doc.splitTextToSize(text3, 190);
      doc.text(splitText3, 10, currentY);
      currentY += splitText3.length * 4.5;

      currentY += 2;
      const text4 = `Enfin, afin de mettre à jour les informations concernant les élèves de la Madressah de Plateau Caillou, nous vous remercions de bien vouloir remplir le formulaire suivant :`;
      const splitText4 = doc.splitTextToSize(text4, 190);
      doc.text(splitText4, 10, currentY);
      currentY += splitText4.length * 4.5;

      currentY += 6;
      const startY = currentY;

      // ===== Bloc unique avec tous les champs =====
      doc.setFontSize(11);
      doc.setFont("Helvetica", "bold");

      // Contour du bloc unique
      const blocHeight = 68;
      doc.rect(10, startY, 190, blocHeight);

      // Deux colonnes
      const leftX = 12;
      const rightX = 110;
      let lineY = startY + 8;

      // Ligne 1 : Nom et Prénom de l'élève
      doc.text("Nom de l'élève :", leftX, lineY);
      doc.line(leftX + 31, lineY + 1, 100, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(formData.nomEnfant.toUpperCase(), leftX + 32, lineY);
      doc.setFont("Helvetica", "bold");

      doc.text("Prénom de l'élève :", rightX, lineY);
      doc.line(rightX + 37, lineY + 1, 198, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(capitalize(formData.prenomEnfant), rightX + 38, lineY);
      doc.setFont("Helvetica", "bold");

      // Ligne 2 : Âge
      lineY += 10;
      doc.text("Âge de l'élève :", leftX, lineY);
      doc.line(leftX + 30, lineY + 1, 60, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text( `${formData.age} ans`, leftX + 31, lineY);
      doc.setFont("Helvetica", "bold");

      // Ligne 3 : Nom et Prénom du parent
      lineY += 12;
      doc.text("Nom du parent :", leftX, lineY);
      doc.line(leftX + 32, lineY + 1, 100, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(formData.nomParent.toUpperCase(), leftX + 33, lineY);
      doc.setFont("Helvetica", "bold");

      doc.text("Prénom du parent :", rightX, lineY);
      doc.line(rightX + 37, lineY + 1, 198, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(capitalize(formData.prenomParent), rightX + 38, lineY);
      doc.setFont("Helvetica", "bold");

      // Ligne 4 : Téléphone et Email
      lineY += 10;
      doc.text("N° de téléphone portable :", leftX, lineY);
      doc.line(leftX + 50, lineY + 1, 100, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(formData.telephone, leftX + 51, lineY);
      doc.setFont("Helvetica", "bold");

      doc.text("Email :", rightX, lineY);
      doc.line(rightX + 14, lineY + 1, 198, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(formData.email, rightX + 15, lineY);
      doc.setFont("Helvetica", "bold");

      // Ligne 5 : Adresse (première ligne - rue/numéro)
      lineY += 10;
      doc.text("Adresse :", leftX, lineY);
      doc.line(leftX + 19, lineY + 1, 198, lineY + 1);
      doc.setFont("Helvetica", "normal");

      // Diviser l'adresse sur le code postal (5 chiffres)
      const postalCodeMatch = formData.adresse.match(/\b\d{5}\b/);
      let addressLine1 = formData.adresse;
      let addressLine2 = "";

      if (postalCodeMatch) {
        const postalCodeIndex = postalCodeMatch.index || 0;
        addressLine1 = formData.adresse.substring(0, postalCodeIndex).trim();
        addressLine2 = formData.adresse.substring(postalCodeIndex).trim();
      }

      doc.text(addressLine1, leftX + 20, lineY);
      doc.setFont("Helvetica", "bold");

      // Ligne 6 : Deuxième ligne pour l'adresse (code postal + ville)
      lineY += 8;
      doc.line(leftX, lineY + 1, 198, lineY + 1);
      doc.setFont("Helvetica", "normal");
      doc.text(addressLine2.toUpperCase(), leftX, lineY);
      doc.setFont("Helvetica", "bold");

      // ===== Texte final =====
      let finalY = startY + blocHeight + 8;

      doc.setFontSize(11);
      doc.setFont("Helvetica", "normal");
      const cotisationText = doc.splitTextToSize(
        "La cotisation par élève est de 10€ par mois et 100€ pour l'année, je vous rappelle que cette cotisation participe au fonctionnement de la Madressah et aussi de l'Ibadat Khana.",
        190
      );
      doc.text(cotisationText, 10, finalY);
      finalY += cotisationText.length * 4.5;

      // Signature
      finalY += 8;
      doc.setFont("Helvetica", "bold");
      doc.text("Le Bureau, AMSPC", 200, finalY, { align: 'right' });


      // Télécharger le PDF
      doc.save(`Inscription_Madressah_${formData.nomEnfant}_${formData.prenomEnfant}_${academicYear.replace("/", "-")}.pdf`);
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      alert("Une erreur est survenue lors de la génération du PDF. Veuillez réessayer.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Générer et télécharger le PDF
    generatePDF();
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="nomEnfant" className="block text-sm font-medium text-darkGray mb-2">
              Nom de l&apos;enfant *
            </label>
            <input
              type="text"
              id="nomEnfant"
              name="nomEnfant"
              value={formData.nomEnfant}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="prenomEnfant" className="block text-sm font-medium text-darkGray mb-2">
              Prénom de l&apos;enfant *
            </label>
            <input
              type="text"
              id="prenomEnfant"
              name="prenomEnfant"
              value={formData.prenomEnfant}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-darkGray mb-2">
              Âge *
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="nomParent" className="block text-sm font-medium text-darkGray mb-2">
              Nom du parent/tuteur *
            </label>
            <input
              type="text"
              id="nomParent"
              name="nomParent"
              value={formData.nomParent}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="prenomParent" className="block text-sm font-medium text-darkGray mb-2">
              Prénom du parent/tuteur *
            </label>
            <input
              type="text"
              id="prenomParent"
              name="prenomParent"
              value={formData.prenomParent}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-darkGray mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="telephone" className="block text-sm font-medium text-darkGray mb-2">
              Téléphone *
            </label>
            <input
              type="tel"
              id="telephone"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label htmlFor="adresse" className="block text-sm font-medium text-darkGray mb-2">
            Adresse *
          </label>
          <input
            type="text"
            id="adresse"
            name="adresse"
            value={formData.adresse}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent"
          />
        </div>

        <div className="pt-4">
          <Button type="submit" size="lg" className="w-full">
            T&eacute;l&eacute;charger le formulaire
          </Button>
        </div>
      </form>
    </div>
  );
}
