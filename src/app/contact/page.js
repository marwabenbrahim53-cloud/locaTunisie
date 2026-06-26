import ContactForm from "../../components/ContactForm";

export default function ContactPage() {
  const cardStyle = {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', // هذا اللي يعمل التأثير الاحترافي
    flex: 1
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#333' }}>Contactez-nous</h1>
      
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        
        
        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Envoyez-nous un message</h2>
          <ContactForm />
        </div>

    
        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Nos coordonnées</h2>
          <div style={{ lineHeight: '2.5', color: '#555' }}>
            <p>📍 <strong>Adresse :</strong> 123 Rue de l'Immobilier, Sousse</p>
            <p>📞 <strong>Téléphone :</strong> +216 73 000 000</p>
            <p>📧 <strong>Email :</strong> contact@agence-immo.tn</p>
            <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
              <p>Horaires d'ouverture :</p>
              <p>Lun - Ven : 09:00 - 18:00</p>
            </div>
          </div>

          <img 
            src="/contact.jpg" 
            alt="Sousse" 
            style={{ 
              width: '100%', 
              marginTop: '20px', 
              borderRadius: '10px', 
              objectFit: 'cover',
              height: '250px' 
            }} 
          />


        </div>

      </div>
    </div>
  );
}