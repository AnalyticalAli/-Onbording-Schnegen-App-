import { useState, useEffect, useRef } from 'react'

import { motion } from 'framer-motion'

import { Camera, Upload, Check, Shield } from 'lucide-react'

import { ScreenHeader, BottomCTA } from '../components/ui'



interface Props {

  onBack: () => void

  onUpload: () => void

  progress?: string

}



export function PassportUploadScreen({ onBack, onUpload, progress }: Props) {

  const [uploading, setUploading] = useState(false)

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)



  useEffect(() => {

    return () => {

      if (timeoutRef.current) clearTimeout(timeoutRef.current)

    }

  }, [])



  const handleUpload = () => {

    if (uploading) return

    setUploading(true)

    timeoutRef.current = setTimeout(() => {

      onUpload()

    }, 1200)

  }



  return (

    <div className="passport-screen screen-body">

      <ScreenHeader

        title="Upload your passport"

        subtitle="We'll securely extract your information to speed up your application."

        onBack={onBack}

        progress={progress}

      />



      <div className={`upload-zone ${uploading ? 'uploading' : ''}`}>

        <div className="upload-icon-wrap">

          <Upload size={28} />

        </div>

        <p style={{ fontWeight: 600, marginBottom: 4 }}>{uploading ? 'Uploading…' : 'Drag & drop or tap below'}</p>

        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>PDF, JPG or PNG · Max 10MB</p>

        {uploading && (

          <motion.div

            style={{ height: 4, background: 'var(--border)', borderRadius: 4, marginTop: 16, overflow: 'hidden' }}

          >

            <motion.div

              style={{ height: '100%', background: 'var(--accent)' }}

              initial={{ width: '0%' }}

              animate={{ width: '100%' }}

              transition={{ duration: 1 }}

            />

          </motion.div>

        )}

      </div>



      <div className="upload-options">

        <button type="button" className="upload-option-btn" onClick={handleUpload} disabled={uploading}>

          <Upload size={22} />

          Upload file

        </button>

        <button type="button" className="upload-option-btn" onClick={handleUpload} disabled={uploading}>

          <Camera size={22} />

          Scan with camera

        </button>

      </div>



      <ul className="trust-list">

        {[

          'Bank-level encryption',

          'Never shared without permission',

          'Delete anytime',

          'Used only for visa preparation',

        ].map((t) => (

          <li key={t}><Check size={16} />{t}</li>

        ))}

      </ul>



      <div className="scan-tips">

        <h4><Shield size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Scan tips</h4>

        <ul>

          <li>Use good lighting, avoid glare</li>

          <li>Keep all four corners visible</li>

          <li>Photo page must be fully in frame</li>

        </ul>

      </div>



      {!uploading && (

        <BottomCTA onClick={handleUpload}>Upload passport</BottomCTA>

      )}

    </div>

  )

}


