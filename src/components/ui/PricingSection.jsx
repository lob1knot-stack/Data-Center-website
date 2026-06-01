import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UilArrowRight, UilCheck } from './Icons';
import { PRICING_PLANS } from '../../data/siteData';
import './PricingSection.css';

const PricingSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

 
};

export default PricingSection;
