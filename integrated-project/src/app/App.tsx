import { Database, LayoutGrid, Network, Settings, Sun, Moon, Sliders, BookOpen, Video, Mic, Signal } from 'lucide-react';
import './app.css';

interface TechCardProps {
  title: string;
  state: string;
  stateColor: string;
  imageUrl: string;
  description: string;
  footer1: string;
  footer2: string;
  icon: React.ReactNode;
}

function TechCard({ title, state, stateColor, imageUrl, description, footer1, footer2, icon }: TechCardProps) {
  return (
    <div className="tech-card">
      <div className="card-content">
        <div className="card-header">
          <span className="card-title">{title}</span>
          <div className="card-state" style={{ background: stateColor }}>
            {icon}
            {state}
          </div>
        </div>
        <div className="card-visual">
          <img src={imageUrl} alt={title} />
          <div className="visual-overlay"></div>
        </div>
        <div className="card-body">{description}</div>
        <div className="card-footer">
          <span>{footer1}</span>
          <span>{footer2}</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-container">
      <div className="bg-matrix"></div>
      <div className="bg-vignette"></div>

      <div className="interface-layer">
        {/* Header */}
        <div className="top-bar">
          <div className="brand-section">
            <div className="brand-box">
              <span className="brand-text">MUSIQ MATRIX</span>
            </div>
          </div>

          <div className="nav-menu">
            <div className="nav-item active">
              <LayoutGrid size={14} />
              Dashboard
            </div>
            <div className="nav-item">
              <Database size={14} />
              Archives
            </div>
            <div className="nav-item">
              <Network size={14} />
              Neural Net
            </div>
            <div className="nav-item">
              <Settings size={14} />
              System
            </div>
          </div>

          <div className="system-status">
            <div className="blink-dot"></div>
            <span>CORE ONLINE</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>|</span>
            <span>CMD. RELIC</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid-layout">
          {/* Left Column */}
          <div className="side-panel">
            <TechCard
              title="Digital Assets"
              state="SECURE"
              stateColor="#FFD000"
              imageUrl="https://images.unsplash.com/photo-1590285836796-f772deafabfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwZGlnaXRhbCUyMGNyeXB0b2N1cnJlbmN5JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzEzMzIxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
              description="Manage tokenized audio fragments and secure blockchain items in the vault."
              footer1="VAULT: 12.4K"
              footer2="SYNC: AUTO"
              icon={<Database size={10} style={{ marginRight: '4px' }} />}
            />

            <TechCard
              title="Light Keys"
              state="ACTIVE"
              stateColor="#00FF9D"
              imageUrl="https://images.unsplash.com/photo-1701836924335-0d390161d4a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG93aW5nJTIwZ29sZGVuJTIwbGlnaHQlMjBlbmVyZ3klMjBjcnlzdGFsJTIwYWJzdHJhY3QlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MTMzMjE3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
              description="Harmonic frequencies aligned with major scales and uplifting energy signatures."
              footer1="FREQ: 432Hz"
              footer2="KEYS: 12"
              icon={<Sun size={10} style={{ marginRight: '4px' }} />}
            />

            <TechCard
              title="Shadow Keys"
              state="DORMANT"
              stateColor="#555"
              imageUrl="https://images.unsplash.com/photo-1653939613212-51d2e4a1288b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwb2JzaWRpYW4lMjBteXN0ZXJpb3VzJTIwZGlnaXRhbCUyMGFic3RyYWN0JTIwdm9pZCUyMGJsYWNrJTIwcHVycGxlfGVufDF8fHx8MTc3MTMzMjE3NHww&ixlib=rb-4.1.0&q=80&w=1080"
              description="Minor keys and dissonant structures for deep, atmospheric soundscapes."
              footer1="DEPTH: 88%"
              footer2="KEYS: 8"
              icon={<Moon size={10} style={{ marginRight: '4px' }} />}
            />
          </div>

          {/* Center Column */}
          <div className="center-stage">
            <div className="viewport-frame">
              <div className="vp-corner vp-tl"></div>
              <div className="vp-corner vp-tr"></div>
              <div className="vp-corner vp-bl"></div>
              <div className="vp-corner vp-br"></div>

              <div className="data-readout">
                ID: 8492-AX<br />
                SYNC: 99.9%<br />
                LATENCY: 4ms<br />
                STATUS: INTERACTIVE
              </div>

              <div className="main-display">
                <div className="scan-overlay"></div>
                <img
                  src="https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcxMzMyMTc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="AI Agent"
                />
              </div>

              <div className="comms-hud">
                <div className="hud-title-bar">
                  <span>SECURE_CHANNEL_01</span>
                  <span>
                    <Signal size={12} style={{ color: '#00FF9D' }} />
                  </span>
                </div>
                <div className="hud-content">
                  <div className="msg-line">
                    [SYSTEM]: Handshake complete. Encryption: AES-256.
                  </div>
                  <div className="msg-line">
                    [SYSTEM]: User "Relic" identified. Biometrics match.
                  </div>
                  <div className="msg-line active">
                    "Welcome back, Commander. Awaiting your directive for the next session."
                  </div>
                </div>
                <div className="voice-control">
                  <Mic size={12} />
                  Voice Command Active
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="side-panel">
            <TechCard
              title="Vibe Blender"
              state="READY"
              stateColor="#FFD000"
              imageUrl="https://images.unsplash.com/photo-1767474833531-c1be2788064a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMG1peGVyJTIwbXVzaWMlMjBwcm9kdWN0aW9uJTIwc3R1ZGlvJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MTMzMjE3NXww&ixlib=rb-4.1.0&q=80&w=1080"
              description="Fuse music styles using AI generative layers to create unique audio stems."
              footer1="LOAD: 34%"
              footer2="STEMS: 4"
              icon={<Sliders size={10} style={{ marginRight: '4px' }} />}
            />

            <TechCard
              title="Integrated Lore"
              state="SYNCED"
              stateColor="#FFD000"
              imageUrl="https://images.unsplash.com/photo-1767043577943-4ba34b0725c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbGQlMjBib29rcyUyMGxpYnJhcnklMjB2aW50YWdlJTIwa25vd2xlZGdlfGVufDF8fHx8MTc3MTMzMjE3NXww&ixlib=rb-4.1.0&q=80&w=1080"
              description="Access the deep history and legends embedded in the music matrix blockchain."
              footer1="DOCS: 1.2K"
              footer2="READ: 45%"
              icon={<BookOpen size={10} style={{ marginRight: '4px' }} />}
            />

            <TechCard
              title="Video Transmissions"
              state="LIVE"
              stateColor="#FF0055"
              imageUrl="https://images.unsplash.com/photo-1687389806477-22be64a5480f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdmlkZW8lMjBjYWxsJTIwaG9sb2dyYW0lMjBzY3JlZW5zJTIwZGlnaXRhbCUyMGNvbW11bmljYXRpb258ZW58MXx8fHwxNzcxMzMyMTc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
              description="Real-time holographic communication feeds from allied nodes in the network."
              footer1="FEEDS: 3"
              footer2="QOS: HIGH"
              icon={<Video size={10} style={{ marginRight: '4px' }} />}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="bottom-status">
          <div className="status-group">
            <div className="status-item">
              SERVER: <span>US-EAST-4</span>
            </div>
            <div className="status-item">
              UPTIME: <span>99.99%</span>
            </div>
            <div className="status-item">
              MEMORY: <span>64TB</span>
            </div>
          </div>
          <div className="status-group">
            <div className="status-item">
              <span>v4.3.0-stable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
