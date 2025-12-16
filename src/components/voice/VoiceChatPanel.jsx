// src/components/voice/VoiceChatPanel.jsx
import MicButton from '../../../transcripts/MicButton';
import TranscriptView from '../../../transcripts/TranscriptView';

function VoiceChatPanel() {
  return (
    <div className="voice-panel">
      <MicButton />
      <TranscriptView />
    </div>
  );
}

export default VoiceChatPanel;
