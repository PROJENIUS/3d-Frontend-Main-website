/**
 * FILE: Reveal.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Common/Reveal/Reveal.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Reveal module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Reveal
 * IMPORTS: framer-motion
 * HOOKS: useReducedMotion
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import { useReducedMotion, motion } from 'framer-motion';
export default function Reveal({children,className='',delay=0,as='div'}){const reduce=useReducedMotion();const Tag=motion[as]||motion.div;return <Tag className={className} initial={reduce?false:{opacity:0,y:18}} whileInView={reduce?{}:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay,ease:[.22,1,.36,1]}}>{children}</Tag>}
