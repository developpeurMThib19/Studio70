import "./Footer.css";
import { InstagramIcon  } from "./icons";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* COLONNE 1 */}
        <div>
          <h4>Aide & Contact</h4>
          <p>Nous contacter</p>
          <p>Informations livraison</p>
          <p>Annulation et retours</p>
          <p>Questions fréquentes</p>
          <p>Moyens de paiement</p>
        </div>

        {/* COLONNE 2 */}
        <div>
          <h4>À propos</h4>
          <p>Qui sommes-nous ?</p>
          <p>Conditions générales de vente</p>
          <p>Avis clients</p>
          <p>Engagements qualité</p>
          <p>Mentions légales</p>
        </div>

        {/* COLONNE 3 */}
        <div>
          <h4>Mon compte client</h4>
          <p>Suivi de mes commandes</p>
          <p>Mes abonnements</p>
          <p>Mon panier</p>
          <p>Mot de passe oublié</p>
        </div>

        {/* COLONNE 4 */}
        <div>
          <h4>Vous êtes ?</h4>
          <p>Marchand Marketplace</p>
          <p>Professionnel</p>
          <p>Recrutement</p>
          <p>Presse</p>
        </div>

        {/* COLONNE 5 (Réseaux) */}
        <div>
          <h4>Suivez-nous !</h4>

          <div className="socials">
            <span>🔵</span>
            <InstagramIcon />
            <span>🟣</span>
            <span>⚫</span>
          </div>
        </div>

      </div>

      {/* BAS DU FOOTER */}
      <div className="footer-bottom">
        <p>
          © 2026 Studio70 - Tous droits réservés
        </p>
      </div>

    </footer>
  );
}

export default Footer;