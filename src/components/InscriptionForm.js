'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// القواعد المطلوبة في ورقة الـ PFE
const schema = yup.object().shape({
  nom: yup.string().min(5, "Minimum 5 caractères").required("Nom requis"),
  telephone: yup.string().matches(/^\d{8}$/, "Doit contenir 8 chiffres").required("Téléphone requis"),
  motDePasse: yup.string().min(6, "Minimum 6 caractères").required("Mot de passe requis"),
  confirmation: yup.string()
    .oneOf([yup.ref('motDePasse')], "Doit être identique au mot de passe")
    .required("Confirmation requise"),
  acceptation: yup.bool().oneOf([true], "Vous devez accepter les conditions")
});

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    mode: "onSubmit"
  });

  const onSubmit = (data) => {
    alert("Félicitations ! Votre compte a été créé avec succès.");
    console.log("Données :", data);
  };

  const inputStyle = { width: '100%', padding: '12px', marginTop: '5px', borderRadius: '8px', border: '1px solid #ccc' };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', maxWidth: '400px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Inscription</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label>Nom :</label>
        <input {...register("nom")} style={inputStyle} />
        <p style={{ color: 'red', fontSize: '12px' }}>{errors.nom?.message}</p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Téléphone :</label>
        <input {...register("telephone")} style={inputStyle} />
        <p style={{ color: 'red', fontSize: '12px' }}>{errors.telephone?.message}</p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Mot de passe :</label>
        <input {...register("motDePasse")} type="password" style={inputStyle} />
        <p style={{ color: 'red', fontSize: '12px' }}>{errors.motDePasse?.message}</p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Confirmation :</label>
        <input {...register("confirmation")} type="password" style={inputStyle} />
        <p style={{ color: 'red', fontSize: '12px' }}>{errors.confirmation?.message}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label><input type="checkbox" {...register("acceptation")} /> J'accepte les conditions</label>
        <p style={{ color: 'red', fontSize: '12px' }}>{errors.acceptation?.message}</p>
      </div>

      <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#F59E0B', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
        S'inscrire
      </button>
    </form>
  );
}