import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import TextareaAutosize from 'react-textarea-autosize';
import CopilotToggle from './MessageInputActions/Copilot';
import Focus from './MessageInputActions/Focus';
import Optimization from './MessageInputActions/Optimization';
import Attach from './MessageInputActions/Attach';
import { File } from './ChatWindow';

const EmptyChatMessageInput = ({
  sendMessage,
  focusMode,
  setFocusMode,
  optimizationMode,
  setOptimizationMode,
  fileIds,
  setFileIds,
  files,
  setFiles,
}: {
  sendMessage: (message: string) => void;
  focusMode: string;
  setFocusMode: (mode: string) => void;
  optimizationMode: string;
  setOptimizationMode: (mode: string) => void;
  fileIds: string[];
  setFileIds: (fileIds: string[]) => void;
  files: File[];
  setFiles: (files: File[]) => void;
}) => {
  const [copilotEnabled, setCopilotEnabled] = useState(false);
  const [message, setMessage] = useState('');

  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;

      const isInputFocused =
        activeElement?.tagName === 'INPUT' ||
        activeElement?.tagName === 'TEXTAREA' ||
        activeElement?.hasAttribute('contenteditable');

      if (e.key === '/' && !isInputFocused) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    inputRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        sendMessage(message);
        setMessage('');
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage(message);
          setMessage('');
        }
      }}
      className="w-full"
    >
      <div className="flex w-full flex-col rounded-lg border border-light-200 bg-light-secondary px-5 pb-2 pt-5 dark:border-dark-200 dark:bg-dark-secondary">
        <TextareaAutosize
          ref={inputRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          minRows={2}
          className="max-h-24 w-full resize-none bg-transparent text-sm text-black placeholder:text-black/50 focus:outline-none dark:text-white dark:placeholder:text-white/50 lg:max-h-36 xl:max-h-48"
          placeholder="「転職を考えているけど...」「どんな資格を取るべき？」など"
        />
        <div className="mt-4 flex flex-row items-center justify-between">
          <div className="flex flex-row items-center space-x-2 lg:space-x-4">
            {/* <Focus focusMode={focusMode} setFocusMode={setFocusMode} /> */}
            {/* <Attach
              fileIds={fileIds}
              setFileIds={setFileIds}
              files={files}
              setFiles={setFiles}
              showText
            /> */}
          </div>
          <div className="flex flex-row items-center space-x-1 sm:space-x-4">
            {/* <Optimization
              optimizationMode={optimizationMode}
              setOptimizationMode={setOptimizationMode}
            /> */}
            <button
              disabled={message.trim().length === 0}
              className="rounded-full bg-[#24A0ED] p-2 text-white transition duration-100 hover:bg-opacity-85 disabled:bg-[#e0e0dc] disabled:text-black/50 dark:disabled:bg-[#ececec21] dark:disabled:text-white/50"
            >
              <ArrowRight className="bg-background" size={17} />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default EmptyChatMessageInput;
