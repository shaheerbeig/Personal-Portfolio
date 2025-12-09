import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaDatabase, FaAws, FaDocker, FaServer } from 'react-icons/fa';
import { SiApachespark, SiSnowflake } from 'react-icons/si';
import aboutImage from '../assets/about-image.png';

const DataEngineeringAnimation = () => {
    // Floating animation variants
    const float = (duration, delay) => ({
        animate: {
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                duration: duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay
            }
        }
    });

    const icons = [
        { Icon: FaPython, color: "#3b82f6", top: "10%", left: "10%", duration: 3, delay: 0 },
        { Icon: FaDatabase, color: "#ef4444", top: "20%", right: "10%", duration: 4, delay: 1 },
        { Icon: FaAws, color: "#f97316", bottom: "20%", left: "5%", duration: 3.5, delay: 0.5 },
        { Icon: SiApachespark, color: "#eab308", bottom: "10%", right: "15%", duration: 4.5, delay: 1.5 },
        { Icon: SiSnowflake, color: "#3b82f6", top: "5%", right: "30%", duration: 5, delay: 2 },
        { Icon: FaDocker, color: "#0ea5e9", bottom: "40%", right: "5%", duration: 3.8, delay: 0.8 },
    ];

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {/* Main Illustration */}
            <motion.img
                src={aboutImage}
                alt="Data Engineer"
                style={{ width: '100%', height: 'auto', maxWidth: '500px', position: 'relative', zIndex: 1 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
            />

            {/* Floating Icons Overlay */}
            {icons.map((item, index) => (
                <motion.div
                    key={index}
                    style={{
                        position: 'absolute',
                        top: item.top,
                        left: item.left,
                        right: item.right,
                        bottom: item.bottom,
                        zIndex: 2,
                        background: 'white',
                        padding: '10px',
                        borderRadius: '50%',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    variants={float(item.duration, item.delay)}
                    animate="animate"
                >
                    <item.Icon size={24} color={item.color} />
                </motion.div>
            ))}
        </div>
    );
};

export default DataEngineeringAnimation;
