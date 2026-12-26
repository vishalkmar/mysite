import React, { useState } from 'react';
import { FiChevronDown, FiCode, FiSmartphone, FiSearch, FiPenTool, FiShield, FiCpu,FiCheckCircle, FiAward, FiServer, FiHelpCircle  } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from '../header';
import Footer from '../footer';
import { faqCategories as faqData } from '../seo/faqs';

const categoryIcons = {
  1: <FiCode style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  2: <FiSearch style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  3: <FiSmartphone style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  4: <FiShield style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  5: <FiSearch style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  7: <FiCpu style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  8: <FiCheckCircle style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  9: <FiAward style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  10: <FiServer style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
  11: <FiHelpCircle style={{ color: '#4facfe', fontSize: '1.5rem' }} />,
};

const FAQPage = () => {
  // FAQ data lives in src/seo/faqs.js (also used for the FAQPage structured data).
  const faqCategories = faqData.map((category) => ({ ...category, icon: categoryIcons[category.id] }));

  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (id) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  return (
    <>
        <Header/>
  
    <div className="container-fluid py-5" style={{ 
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
       background: 'var(--site-bg)',

    }}>
      <div className="text-center mb-5">
        <h1 style={{ 
        
          fontWeight: 'bold',
          color: '#0a1a2e',
          marginBottom: '1rem',
          background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily:'orbitron',
          fontSize:"4.5rem"
        }}>
          Frequently Asked Questions
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#6c757d',
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          Find answers to common questions about our services.
        </p>
      </div>

      <div className="row">
        {faqCategories.map((category) => (
          <div key={category.id} className="col-md-6 mb-4">
            <div className="card h-100 border-0 shadow-sm" style={{ 
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'transform 0.3s ease',
              ':hover': { transform: 'translateY(-5px)' }
            }}>
              <div className="card-header site-surface" style={{ 
                borderBottom: '1px solid rgba(0,0,0,0.1)',
                padding: '1.5rem',
                 background: 'var(--site-surface)',
              }}>
                <div className="d-flex align-items-center">
                  {category.icon}
                  <h2 className="mb-0 ms-3" style={{ 
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: 'white'
                  }}>
                    {category.title}
                  </h2>
                </div>
              </div>
              <div className="card-body" style={{ padding: '0', background: 'var(--site-surface)', }}>
                {category.questions.map((item) => (
                  <div key={item.id} className="border-bottom" style={{ 
                    borderColor: 'rgba(0,0,0,0.05)',
                    padding: '1.5rem',
                    cursor: 'pointer'
                  }} onClick={() => toggleQuestion(`${category.id}-${item.id}`)}>
                    <div className="d-flex justify-content-between align-items-center">
                      <h4 style={{ 
                        fontSize: '1.1rem',
                        fontWeight: '500',
                        
                        marginBottom: '0',
                        color:'white',
                        fontFamily:'orbitron',
                       
                      }}>
                        {item.question}
                      </h4>
                      <motion.div
                        animate={{ rotate: activeQuestion === `${category.id}-${item.id}` ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FiChevronDown style={{ color: '#6c757d' }} />
                      </motion.div>
                    </div>
                    <AnimatePresence>
                      {activeQuestion === `${category.id}-${item.id}` && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="mt-3 mb-0" style={{ 
                            color: 'white',
                            lineHeight: '1.6'
                          }}>
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Animation Styles */}
      <style>
        {`
          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          }
          
          @media (max-width: 768px) {
            .card {
              margin-bottom: 1.5rem;
            }
            
            h1 {
              font-size: 2rem;
            }
          }
        `}
      </style>
    </div>

<Footer/>
      </>
  );
};

export default FAQPage;