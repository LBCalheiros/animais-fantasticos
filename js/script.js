// Scroll Suave

import ScrollSuave from "./modules/scroll-suave.js";

const scrollSuave = new ScrollSuave('.js-menu a[href^="#"]');
scrollSuave.init();

// Animação ao Scroll

import initScrollAnima from "./modules/scroll-animacao.js";
initScrollAnima();

// Accordion List

import Accordion from "./modules/accordion.js";

const accordion = new Accordion(".js-accordion dt");
accordion.init();

// Animal tab

import TabNav from "./modules/tabnav.js";

const tabNav = new TabNav(".js-tabmenu li", ".js-tabcontent section");
tabNav.init();

// Modal / Login

import Modal from "./modules/modal.js";

const modal = new Modal(
  '[data-modal="abrir"]',
  '[data-modal="fechar"]',
  '[data-modal="container"]',
);
modal.init();

// Tooltip

import Tooltip from "./modules/tooltip.js";

const tooltip = new Tooltip("[data-tooltip]");
tooltip.init();

// Dropdown Menu

import initDropdownMenu from "./modules/dropdown-menu.js";

initDropdownMenu();

// Menu Mobile

import initMenuMobile from "./modules/menu-mobile.js";

initMenuMobile();

// Date Object

import initFuncionamento from "./modules/funcionamento.js";

initFuncionamento();

// Fetch Animais

import initFetchAnimais from "./modules/fetch-animais.js";

initFetchAnimais();

// Fetch Bitcoin

import initFetchBitcoin from "./modules/fetch-bitcoin.js";

initFetchBitcoin();
