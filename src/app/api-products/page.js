'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Smartphone,
  MapPin,
  UserCheck,
  Landmark,
  Building2,
  ReceiptText,
  Scale,
  Car,
  Layers,
  ExternalLink,
} from 'lucide-react';
import ParticleBackground from '../apis/components/ParticleBackground';
import Sidebar from '../apis/components/Sidebar';
import GstNavbar from '../apis/components/GstNavbar';
import Footer from '../apis/components/Footer';
import initialApiData from '../apis/data/apiData.json';
import apiDocsStyles from '../apis/styles/apiDocs.module.scss';
import styles from './apiProducts.module.scss';
import { getKnowMoreUrl } from './apiProductUrls';

// Map category names to Lucide icons
const CATEGORY_ICONS = {
  Authentication: ShieldCheck,
  'Mobile Verification': Smartphone,
  'Area Tracking': MapPin,
  'KYC Verification': UserCheck,
  'Banking in Finance': Landmark,
  'Company Records': Building2,
  'Tax Verification': ReceiptText,
  'Due Diligence & Compliance': Scale,
  'Automobile Tracing': Car,
};

export default function ApiProductsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Group endpoints by category from apiData.json
  const { categoryNames, categoriesMap } = useMemo(() => {
    const endpointsList = initialApiData?.endpoints
      ? Object.values(initialApiData.endpoints)
      : [];

    const map = {};
    endpointsList.forEach((ep) => {
      if (!ep) return;
      const catName = ep.meta?.category || 'General';
      if (!map[catName]) {
        map[catName] = [];
      }
      const rawName = ep.meta?.title || ep.id;
      const cleanName =
        typeof rawName === 'string' ? rawName.replace(/^\d+[\.\-\s]+/, '') : rawName;

      map[catName].push({
        id: ep?.id,
        name: cleanName,
        method: ep?.endpoint?.method || '',
        description: ep.endpoint?.description || '',
        navigateUrl: ep?.navigateUrl ?? ''
      });
    });

    return {
      categoryNames: Object.keys(map),
      categoriesMap: map,
    };
  }, []);

  const defaultTab = categoryNames.includes('Mobile Verification')
    ? 'Mobile Verification'
    : categoryNames[0] || '';

  const [activeTab, setActiveTab] = useState(defaultTab);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const activeServices = categoriesMap[activeTab] || [];
  const ActiveCategoryIcon = CATEGORY_ICONS[activeTab] || Layers;

  console.log("activeServices", categoriesMap)

  return (
    <div className={apiDocsStyles.pageContainer}>
      {/* Ambient Particle Starfield Background */}
      <ParticleBackground />

      {/* Global Top Navbar */}
      <GstNavbar onToggleApiSidebar={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

      {/* Mobile & Tablet Sub-bar with Hamburger to open API Sidebar */}
      <header className={apiDocsStyles.mobileNavbar}>
        <div className={apiDocsStyles.mobileNavbarLeft}>
          <button
            type="button"
            className={`${apiDocsStyles.hamburgerBtn} ${isMobileMenuOpen ? apiDocsStyles.hamburgerOpen : ''
              }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span className={apiDocsStyles.hamburgerLine}></span>
            <span className={apiDocsStyles.hamburgerLine}></span>
            <span className={apiDocsStyles.hamburgerLine}></span>
          </button>

          <Link href="/apis/oauth-token" className={apiDocsStyles.homeBadge}>
            <span className={apiDocsStyles.homeText}>
              API Catalogue <span style={{ color: '#22c55e' }}>(30)</span>
            </span>
          </Link>
        </div>

        <button
          type="button"
          className={apiDocsStyles.mobileMenuIndicator}
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Browse APIs"
        >
          <span>All APIs</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </header>

      {/* Blurred Backdrop Overlay when mobile drawer is open */}
      <div
        className={`${apiDocsStyles.sidebarOverlay} ${isMobileMenuOpen ? apiDocsStyles.sidebarOverlayVisible : ''
          }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <div className={apiDocsStyles.mainLayout}>
        {/* Left Sidebar Navigation - Opens each API in a new tab on /api-products */}
        <Sidebar
          data={initialApiData}
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          openInNewTab
          getEndpointHref={getKnowMoreUrl}
        />

        {/* Right Content Area - Category Tabs + API Service Cards */}
        <main className={apiDocsStyles.contentArea}>
          <div className={styles.productsWrapper}>
            <div className={styles.pageHeader}>
              <span className={styles.headerBadge}>
                <span className={styles.badgeDot} />
                API Products Suite
              </span>
              <h1 className={styles.pageTitle}>Explore Our API Products</h1>
              <p className={styles.pageSubtitle}>
                Select a category below to browse our verification, compliance, and identity API
                services.
              </p>
            </div>

            {/* Category Tabs */}
            <div className={styles.tabsContainer} role="tablist" aria-label="API Product Categories">
              <div className={styles.tabsList}>
                {categoryNames.map((catName) => {
                  const IconComponent = CATEGORY_ICONS[catName] || Layers;
                  const isActive = activeTab === catName;
                  const count = categoriesMap[catName]?.length || 0;

                  return (
                    <button
                      key={catName}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(catName)}
                      className={`${styles.tabButton} ${isActive ? styles.tabButtonActive : ''}`}
                    >
                      <IconComponent size={15} />
                      <span>{catName}</span>
                      <span className={styles.tabCount}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Category Title */}
            <div className={styles.sectionHeader}>
              <div className={styles.sectionTitleGroup}>
                <span className={styles.sectionAccentBar} aria-hidden="true" />
                <h2 className={styles.sectionTitle}>{activeTab}</h2>
              </div>
              <span className={styles.sectionMeta}>
                {activeServices.length} {activeServices.length === 1 ? 'API Service' : 'API Services'}
              </span>
            </div>

            {/* API Service Cards */}
            <div className={styles.cardsGrid} role="tabpanel" aria-label={activeTab}>
              {activeServices.map((service) => (
                <article key={service.id} className={styles.serviceCard}>
                  <div className={styles.cardTop}>
                    <div className={styles.cardHeaderRow}>
                      <div className={styles.cardIconBox} aria-hidden="true">
                        <ActiveCategoryIcon size={22} />
                      </div>
                      <span className={styles.methodPill}>{service.method}</span>
                    </div>

                    <h3 className={styles.cardTitle}>{service.name}</h3>
                    <p className={styles.cardDescription}>{service.description}</p>
                  </div>

                  <div className={styles.cardFooter}>
                    <a
                      href={getKnowMoreUrl(service?.navigateUrl ?? '')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.knowMoreBtn}
                    >
                      <span>Know More</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Global Brand Footer */}
      <Footer />
    </div>
  );
}
