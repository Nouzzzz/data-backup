
import { Link, useNavigate } from 'react-router-dom';

export default function Success() {
 return (
 <main>
 <h1>Thanks for your order</h1>
 <p>Your payment is being confirmed.</p>
 <button>
    <Link to="/">
    Click here to go home
    </Link>
    </button>
 </main>
 );
}