import { useEffect, useState } from 'react'
import { X, ChevronUp, Clock, Tag, Activity, ZoomIn } from 'lucide-react'
import { getCategoryInfo, getStatusInfo, formatDate } from '../../utils/constants'

export default function ComplaintModal({ complaint, hasVoted, onVote, onClose }) {
  const [voting, setVoting] = useState(false)
  const [imageZoomed, setImageZoomed] = useState(false)
  const category = getCategoryInfo(complaint.category)
  const status = getStatusInfo(complaint.status)

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (imageZoomed) setImageZoomed(false)
        else onClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [imageZoomed, onClose])

  // Prevent body scroll while modal open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleVote = async (e) => {
    e.stopPropagation()
    if (voting || !onVote) return
    setVoting(true)
    await onVote(complaint.id)
    setVoting(false)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(5, 5, 16, 0.85)',
          backdropFilter: 'blur(6px)',
          zIndex: 100,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Modal */}
      <div style={{
        position: 'fixed',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '90%', maxWidth: '640px',
        maxHeight: '88vh',
        overflowY: 'auto',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '20px',
        zIndex: 101,
        animation: 'modalIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        <style>{`
          @keyframes modalIn {
            from { opacity: 0; transform: translate(-50%, -48%) scale(0.96); }
            to   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          }
        `}</style>

        {/* Left accent bar */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: '4px', background: category.color,
          borderRadius: '20px 0 0 20px',
        }} />

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between', gap: '12px',
          padding: '24px 24px 0 28px',
        }}>
          <div style={{ flex: 1 }}>
            {/* Badges */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <span style={{
                fontSize: '11px', fontWeight: 600, padding: '4px 10px',
                borderRadius: '20px',
                background: `rgba(${hexToRgb(category.color)}, 0.12)`,
                color: category.color,
              }}>
                {category.icon} {category.label}
              </span>
              <span style={{
                fontSize: '11px', fontWeight: 600, padding: '4px 10px',
                borderRadius: '20px', background: status.bg, color: status.color,
              }}>
                ● {status.label}
              </span>
            </div>

            <h2 style={{
              margin: 0, fontSize: '20px', fontWeight: 700,
              letterSpacing: '-0.4px', lineHeight: 1.3, color: 'var(--text)',
            }}>
              {complaint.title}
            </h2>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              width: '34px', height: '34px', borderRadius: '10px',
              border: '1px solid var(--border)', background: 'var(--surface2)',
              color: 'var(--muted)', cursor: 'pointer', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff6b6b'; e.currentTarget.style.color = '#ff6b6b' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Meta row */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '14px',
          padding: '12px 24px 0 28px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '22px', height: '22px', borderRadius: '6px',
              background: 'var(--surface2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '11px',
            }}>
              {complaint.is_anonymous ? '👤' : '🎓'}
            </div>
            <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>
              {complaint.author_name || 'Anonymous'}
            </span>
          </div>
          <span style={{ color: 'var(--border)' }}>•</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--muted)', fontSize: '13px' }}>
            <Clock size={12} />
            {formatDate(complaint.created_at)}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border)', margin: '20px 24px 0 28px' }} />

        {/* Body */}
        <div style={{ padding: '20px 24px 24px 28px' }}>

          {/* Description */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{
              fontSize: '11px', fontWeight: 600, color: 'var(--muted)',
              letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '10px',
            }}>
              Description
            </div>
            <p style={{
              margin: 0, fontSize: '14px', color: 'var(--text)',
              lineHeight: 1.75, whiteSpace: 'pre-wrap',
            }}>
              {complaint.description}
            </p>
          </div>

          {/* Image */}
          {complaint.image_url && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '11px', fontWeight: 600, color: 'var(--muted)',
                letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '10px',
              }}>
                Attached Image
              </div>
              <div
                onClick={() => setImageZoomed(true)}
                style={{
                  position: 'relative', display: 'inline-block',
                  cursor: 'zoom-in', borderRadius: '12px', overflow: 'hidden',
                  border: '1px solid var(--border)',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--acid)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <img
                  src={complaint.image_url}
                  alt="Complaint attachment"
                  style={{
                    maxWidth: '100%', maxHeight: '280px',
                    display: 'block', objectFit: 'cover',
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,0,0,0)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.35)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}
                >
                  <ZoomIn size={28} color="white" style={{ opacity: 0, transition: 'opacity 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  />
                </div>
                <div style={{
                  position: 'absolute', bottom: '8px', right: '8px',
                  background: 'rgba(0,0,0,0.6)', borderRadius: '6px',
                  padding: '4px 8px', fontSize: '11px', color: 'white',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>
                  <ZoomIn size={11} /> Click to enlarge
                </div>
              </div>
            </div>
          )}

          {/* Admin Remark */}
          {complaint.admin_remarks && (
            <div style={{
              padding: '14px 16px', borderRadius: '12px',
              background: 'rgba(71,184,255,0.06)',
              border: '1px solid rgba(71,184,255,0.2)',
              marginBottom: '20px',
            }}>
              <div style={{
                fontSize: '11px', color: '#47b8ff', fontWeight: 700,
                letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '8px',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}>
                🛡 Admin Response
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text)', lineHeight: 1.6 }}>
                {complaint.admin_remarks}
              </p>
            </div>
          )}

          {/* Footer — vote */}
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '16px', borderTop: '1px solid var(--border)',
          }}>
            <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
              {onVote ? 'Did this complaint resonate with you?' : 'Log in to vote'}
            </span>

            <button
              onClick={handleVote}
              disabled={!onVote || voting}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '9px 18px', borderRadius: '10px',
                border: `1.5px solid ${hasVoted ? 'var(--acid)' : 'var(--border)'}`,
                background: hasVoted ? 'rgba(127,255,0,0.1)' : 'var(--surface2)',
                color: hasVoted ? 'var(--acid)' : 'var(--muted)',
                fontSize: '14px', fontWeight: 700, cursor: onVote ? 'pointer' : 'default',
                transition: 'all 0.15s', opacity: voting ? 0.6 : 1,
                fontFamily: 'Sora, sans-serif',
              }}
              onMouseEnter={e => {
                if (onVote) {
                  e.currentTarget.style.borderColor = 'var(--acid)'
                  e.currentTarget.style.color = 'var(--acid)'
                  e.currentTarget.style.background = 'rgba(127,255,0,0.08)'
                }
              }}
              onMouseLeave={e => {
                if (!hasVoted) {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--muted)'
                  e.currentTarget.style.background = 'var(--surface2)'
                }
              }}
            >
              <ChevronUp size={16} />
              {hasVoted ? 'Voted' : 'Upvote'} · {complaint.votes_count || 0}
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen image zoom */}
      {imageZoomed && complaint.image_url && (
        <div
          onClick={() => setImageZoomed(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.95)',
            zIndex: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out',
            animation: 'fadeIn 0.15s ease',
          }}
        >
          <img
            src={complaint.image_url}
            alt="Enlarged"
            style={{
              maxWidth: '92vw', maxHeight: '92vh',
              objectFit: 'contain', borderRadius: '12px',
              boxShadow: '0 0 80px rgba(0,0,0,0.8)',
            }}
          />
          <button
            onClick={() => setImageZoomed(false)}
            style={{
              position: 'fixed', top: '20px', right: '20px',
              width: '40px', height: '40px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
              color: 'white', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
          <div style={{
            position: 'fixed', bottom: '20px', left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.6)', borderRadius: '20px',
            padding: '6px 16px', fontSize: '12px', color: 'rgba(255,255,255,0.6)',
          }}>
            Press Esc or click anywhere to close
          </div>
        </div>
      )}
    </>
  )
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? `${parseInt(result[1],16)},${parseInt(result[2],16)},${parseInt(result[3],16)}` : '127,255,0'
}
