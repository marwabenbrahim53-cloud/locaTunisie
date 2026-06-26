import Link from "next/link";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-10">
      <div className="container mx-auto text-center">

        <p className="mb-4">
          LocaTunisie © 2025
        </p>

        <Link
          href="/contact"
          className="block mb-4 hover:text-orange-400"
        >
          Contact
        </Link>

        <div className="flex justify-center gap-6 text-2xl">
          <a href="#">
            <FaFacebook />
          </a>

          <a href="#">
            <FaInstagram />
          </a>

          <a href="#">
            <FaXTwitter />
          </a>
        </div>

      </div>
    </footer>
  );
}