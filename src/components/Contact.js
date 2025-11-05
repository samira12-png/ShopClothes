import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = "Le nom est obligatoire.";
    if (!formData.email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else {
      // Simple regex email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) newErrors.email = "Email invalide.";
    }
    if (!formData.message.trim()) newErrors.message = "Le message est obligatoire.";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: null }));
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      // Ici vous pouvez gérer la soumission via API ou email
      console.log("Formulaire soumis", formData);
      setSuccess(true);
      setFormData({ nom: "", email: "", message: "" });
      setErrors({});
    }
  };

  return (
    <>
      <h3>Contact</h3>
      <p className="text-contact">Pour toute demande, veuillez nous contacter via le formulaire ci-dessous ou par email à <a href="mailto:contact@myshop.com">contact@myshop.com</a>.</p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="nom">Nom :</label>
        <input
          type="text"
          id="nom"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          placeholder="Votre nom"
          aria-invalid={errors.nom ? "true" : "false"}
          aria-describedby="nom-error"
        />
        {errors.nom && <span id="nom-error" className="form-error">{errors.nom}</span>}

        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="votre.email@example.com"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby="email-error"
        />
        {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}

        <label htmlFor="message">Message :</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          placeholder="Votre message"
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby="message-error"
        />
        {errors.message && <span id="message-error" className="form-error">{errors.message}</span>}

        <button type="submit" className="btn-primary">Envoyer</button>
        {success && <p className="form-success">Merci pour votre message, nous vous répondrons rapidement.</p>}
      </form>
    </>
  );
}