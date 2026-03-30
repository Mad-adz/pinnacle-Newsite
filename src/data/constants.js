import {
  LuMail,
  LuPhone,
  LuMapPin,
  LuFacebook,
  LuInstagram,
} from "react-icons/lu";
import { BsWhatsapp, BsTwitterX, BsYoutube, BsLinkedin } from "react-icons/bs";

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  {
    label: "Services",
    subMenus: [
      { label: "Investment Consulting", path: "/investment-consulting" },
      { label: "Legal Assistance", path: "/legal-assistance" },
      {
        label: "Home & Property Valuations",
        path: "/home-property-valuations",
      },
      { label: "Property Buying/Selling", path: "/property-buying-selling" },
      {
        label: "Rental Advisory & Management",
        path: "/rental-advisory-management",
      },
      {
        label: "Loan & Debt Resolution Services",
        path: "/loan-debt-resolution-services",
      },
    ],
  },
  { label: "Contact", path: "/contact" },
];

export const footerLinks = [
  {
    id: 1,
    title: "Quick Links",
    links: [
      { id: 1, label: "Home", path: "/" },
      { id: 2, label: "About", path: "/about" },
      { id: 3, label: "Contact", path: "/contact" },
    ],
  },
  {
    id: 2,
    title: "Services",
    links: [
      { id: 1, label: "Investment Consulting", path: "/investment-consulting" },
      { id: 2, label: "Legal Assistance", path: "/legal-assistance" },
      {
        id: 3,
        label: "Home & Property Valuations",
        path: "/home-property-valuations",
      },
      {
        id: 4,
        label: "Property Buying/Selling",
        path: "/property-buying-selling",
      },
      {
        id: 5,
        label: "Rental Advisory & Management",
        path: "/rental-advisory-management",
      },
      {
        id: 6,
        label: "Loan & Debt Resolution Services",
        path: "/loan-debt-resolution-services",
      },
    ],
  },
  {
    id: 3,
    title: "Others",
    links: [
      {
        id: 1,
        label: "Terms & Conditions",
        path: "/terms-and-conditions",
      },
      {
        id: 2,
        label: "Privacy Policy",
        path: "/privacy-policy",
      },
      { id: 3, label: "Blogs", path: "/blogs" },
    ],
  },
  {
    id: 4,
    title: "Follow Us",
    links: [
      { id: 1, label: "Facebook", path: "", Icon: LuFacebook },
      {
        id: 2,
        label: "Instagram",
        path: "https://www.instagram.com/pinnaclefinanceofficial/",
        Icon: LuInstagram,
      },
      {
        id: 3,
        label: "LinkedIn",
        path: "https://www.linkedin.com/in/pinnacle-finance-and-real-estate-770758365/",
        Icon: BsLinkedin,
      },
      {
        id: 4,
        label: "X (twitter)",
        path: "https://x.com/pinnacleofc",
        Icon: BsTwitterX,
      },
      {
        id: 5,
        label: "YouTube",
        path: "https://www.youtube.com/@PinnacleFinanceAndRealEstate",
        Icon: BsYoutube,
      },
    ],
  },
];
