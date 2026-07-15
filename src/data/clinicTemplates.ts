import { ClinicConfig } from '../types';

export const clinicConfig: ClinicConfig = {
    id: 'physio',
    clinicType: 'physio',
    displayName: 'Kinetic Rehab & Physiotherapy',
    brandName: 'Kinetic Physio',
    logoText: 'KineticPhysio',
    tagline: 'Restoring Movement, Empowering Life',
    colors: {
      primary: 'bg-teal-600',
      primaryHover: 'hover:bg-teal-700',
      primaryText: 'text-teal-600',
      primaryLight: 'bg-teal-50',
      accent: 'text-orange-600',
      accentLight: 'bg-orange-50',
    },
    hero: {
      headline: 'Scientific Physical Therapy to Get You Moving Pain-Free',
      subheadline: 'Led by Dr. Marcus Vance, PT, DPT, Kinetic Rehab provides evidence-based physiotherapy, athletic conditioning, and post-operative recovery solutions tailored to your unique anatomy.',
      ctaPrimary: 'Book Physical Assessment',
      ctaSecondary: 'WhatsApp Consultation',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    },
    doctor: {
      name: 'Dr. Marcus Vance, PT, DPT',
      qualification: 'Doctor of Physical Therapy (University of Southern California)',
      title: 'Clinical Director & Orthopedic Specialist',
      experienceYears: 11,
      specialization: 'Sports Injury Rehabilitation & Spinal Disorders',
      introduction: 'Dr. Marcus Vance is a passionate physical therapist who has dedicated over 11 years to orthopaedic rehabilitative medicine. Having worked with collegiate athletes and spinal trauma survivors, Marcus specializes in hands-on manual therapy and biomechanical movement analysis to solve chronic pain at its source.',
      philosophy: 'Rehabilitation is not about passive treatment. It is a collaborative process where we analyze biomechanics, restore joint mobility, and build the muscular intelligence required to prevent future injuries.',
      achievements: [
        'Board Certified Clinical Specialist in Orthopaedic Physical Therapy (OCS)',
        'Former Assistant Physical Therapist for the USC Athletics Program',
        'Published Researcher in the Journal of Orthopaedic & Sports Physical Therapy'
      ],
      photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
    },
    services: [
      {
        id: 'p1',
        title: 'Sports Injury Rehabilitation',
        description: 'Advanced protocols for ligament tears (ACL, MCL), muscle strains, tendonitis, and stress fractures, engineered for a safe, quick return to play.',
        iconName: 'Activity'
      },
      {
        id: 'p2',
        title: 'Post-Surgical Recovery',
        description: 'Structured, progressive mobilization programs following total joint replacements (knee, hip), arthroscopies, and spinal fusions.',
        iconName: 'HeartPulse'
      },
      {
        id: 'p3',
        title: 'Manual Therapy & Mobilization',
        description: 'Hands-on clinical techniques including joint manipulations, myofascial release, and passive stretching to instantly improve range of motion.',
        iconName: 'Sparkles'
      },
      {
        id: 'p4',
        title: 'Spinal Care & Ergonomics',
        description: 'Targeted decompression exercises, core stability training, and posture modification for chronic lower back and cervical pain.',
        iconName: 'Zap'
      },
      {
        id: 'p5',
        title: 'Neurological Rehabilitation',
        description: 'Specialized motor re-learning therapy for individuals recovering from strokes, vestibular balance issues, and peripheral neuropathy.',
        iconName: 'ShieldCheck'
      },
      {
        id: 'p6',
        title: 'Custom Orthotics & Gait Analysis',
        description: 'Digital computerized foot pressure mapping and movement biomechanics capturing to fabricate corrective clinical orthotic supports.',
        iconName: 'Compass'
      }
    ],
    whyChooseUs: [
      {
        id: 'pw1',
        title: '1-on-1 Dedicated Attention',
        description: 'Every session is exclusively spent 1-on-1 with a Doctor of Physical Therapy. No handing off to junior aides.',
        iconName: 'Users'
      },
      {
        id: 'pw2',
        title: 'Modern Rehabilitation Gym',
        description: 'Features specialized equipment including AlterG anti-gravity treadmills, biofeedback sensors, and medical reformers.',
        iconName: 'Cpu'
      },
      {
        id: 'pw3',
        title: 'Evidence-Based Medicine',
        description: 'We prescribe only clinically validated treatment plans. No pseudoscience or infinite treatment subscriptions.',
        iconName: 'FileCheck'
      },
      {
        id: 'pw4',
        title: 'Rapid Recovery Focus',
        description: 'Our objective is to make you self-sufficient. We build home programs that reduce your need for in-office therapy over time.',
        iconName: 'Activity'
      }
    ],
    testimonials: [
      {
        id: 'pt1',
        name: 'Sarah Peterson',
        review: 'I suffered from chronic lower back pain for five years and was told surgery was my only option. Dr. Vance analyzed my pelvic tilt and created a targeted core reactivation program. I am now back to running 10k races pain-free!',
        rating: 5,
        date: 'April 11, 2026',
        photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop',
        tag: 'Chronic Lower Back Pain'
      },
      {
        id: 'pt2',
        name: 'James Reynolds',
        review: 'Following my rotator cuff repair, I did my rehabilitation with Dr. Marcus. His knowledge of sports medicine is phenomenal. He timed the progressive strengthening stages perfectly to restore full mobility.',
        rating: 5,
        date: 'May 30, 2026',
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=120&auto=format&fit=crop',
        tag: 'Shoulder Surgery Recovery'
      },
      {
        id: 'pt3',
        name: 'Emily Chen',
        review: 'The biomechanical running assessment was incredibly eye-opening. They caught a foot pronation that was causing my knee injuries. The custom clinical orthotics they fitted have completely resolved the issue.',
        rating: 5,
        date: 'July 11, 2026',
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop',
        tag: 'Gait Assessment & Orthotics'
      }
    ],
    gallery: [
      {
        id: 'pg1',
        title: 'Active Mobility Treatment Suite',
        category: 'Treatment Room',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop'
      },
      {
        id: 'pg2',
        title: 'Main Orthopedic Rehab Wing',
        category: 'Clinic',
        imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop'
      },
      {
        id: 'pg3',
        title: 'Advanced Gait Analysis System',
        category: 'Equipment',
        imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop'
      },
      {
        id: 'pg4',
        title: 'Manual Mobilization Session',
        category: 'Staff',
        imageUrl: 'https://plus.unsplash.com/premium_photo-1683133816393-b04d94c65872?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBoeXNpY2FsJTIwdGhlcmFweSUyMHNlc3Npb258ZW58MHx8MHx8fDA%3D'
      }
    ],
    contact: {
      phone: '+1 (555) 789-2345',
      email: 'rehab@kineticphysio.com',
      address: '220 Physical Sciences Way, Suite 400, Los Angeles, CA 90024',
      workingHours: {
        weekdays: 'Monday - Friday: 7:00 AM - 7:00 PM',
        saturday: 'Saturday: 8:00 AM - 1:00 PM',
        sunday: 'Sunday: Closed'
      },
      whatsappNumber: '15557892345',
      mapEmbedUrlUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.0298758804!2d-73.9822452!3d40.7613621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzQxLjAiTiA3M8KwNTgnNTYuMCJX!5e0!3m2!1sen!2sus!4v1234567890'
    }
  };