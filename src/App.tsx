/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { platform, ModalOptions } from './adapter/PlatformAdapter';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [modal, setModal] = useState<ModalOptions | null>(null);
  const [modalInput, setModalInput] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    (window as any).__MANUAL_START__ = true;

    platform.onModalChange((m) => {
      setModal(m);
      if (m) {
        setModalInput(m.content || '');
      }
    });

    if (canvasRef.current) {
      platform.init(canvasRef.current);

      import('./game-bundle.js')
        .then(() => {
          if (typeof (window as any).__START_GAME__ === 'function') {
            (window as any).__START_GAME__();
          }
        })
        .catch((err) => {
          console.error('加载游戏核心失败:', err);
        });
    }

    const handleResize = () => {
      platform.updateViewportSize();
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    platform.setMuted(next);
    platform.playSound('click');
  };

  const confirmResetGame = () => {
    try {
      localStorage.removeItem('powu_powu_save_v4');
      localStorage.removeItem('powu_powu_used_names_v1');
      window.location.reload();
    } catch (e) {}
  };

  const handleConfirmModal = () => {
    platform.closeModal(true, modalInput.trim());
  };

  const handleCancelModal = () => {
    platform.closeModal(false);
  };

  return (
    <div className="flex items-center justify-center w-full h-dvh bg-[#161412] text-stone-100 select-none overflow-hidden font-sans">
      {/* 手机竖屏自适应容器：移动端全屏贴合无留白，桌面端按 9:16 竖屏比例居中展示 */}
      <div
        ref={containerRef}
        className="relative w-full h-dvh sm:h-[94dvh] sm:max-h-[900px] sm:w-auto sm:aspect-[9/16] sm:max-w-[96vw] bg-[#F7F3E8] sm:rounded-[28px] overflow-hidden sm:shadow-[0_24px_64px_rgba(0,0,0,0.65)] sm:border-[6px] sm:border-[#2C2620] flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block touch-none cursor-pointer"
        />

        {/* 右上角微信小游戏胶囊区（与游戏内避让区域精准对齐） */}
        <div
          className="absolute top-[14px] right-[12px] h-[32px] px-2.5 rounded-full bg-white/75 backdrop-blur-md border border-stone-400/40 shadow-sm flex items-center gap-2 z-20"
        >
          <button
            onClick={toggleMute}
            className="p-1 text-stone-700 hover:text-stone-950 transition-colors"
            title={muted ? '开启音效' : '静音'}
            aria-label={muted ? '开启音效' : '静音'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-emerald-700" />}
          </button>
          <span className="w-[1px] h-3.5 bg-stone-400/50" aria-hidden="true" />
          <button
            onClick={() => setShowResetConfirm(true)}
            className="p-1 text-stone-700 hover:text-amber-800 transition-colors"
            title="重置存档"
            aria-label="重置存档"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* wx.showModal 模态框渲染（如设置昵称） */}
        {modal && (
          <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="w-full max-w-[300px] bg-[#FCF8F0] border-2 border-[#D4AF37] rounded-2xl p-5 shadow-2xl flex flex-col space-y-4 text-[#3E2F20]">
              <h3 className="font-bold text-base text-[#8B5A2B]">
                {modal.title || '提示'}
              </h3>

              {modal.editable ? (
                <div className="space-y-2">
                  <p className="text-xs text-[#6E5D4F]">{modal.placeholderText || '请输入内容'}</p>
                  <input
                    type="text"
                    autoFocus
                    maxLength={6}
                    value={modalInput}
                    onChange={(e) => setModalInput(e.target.value)}
                    placeholder={modal.placeholderText || '输入昵称'}
                    className="w-full px-3 py-2 bg-white border border-[#D8CEBE] rounded-xl text-[#3E2F20] text-sm focus:outline-none focus:border-[#4A7C59]"
                  />
                </div>
              ) : (
                <p className="text-sm text-[#5A4634]">{modal.content}</p>
              )}

              <div className="flex items-center justify-end space-x-2.5 pt-2 border-t border-[#E6DFCE]">
                <button
                  onClick={handleCancelModal}
                  className="px-4 py-1.5 rounded-xl bg-[#EAE2D2] hover:bg-[#DFD5C0] text-[#5A4634] text-sm font-medium transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleConfirmModal}
                  className="px-4 py-1.5 rounded-xl bg-[#4A7C59] hover:bg-[#3B6648] text-white text-sm font-bold shadow-sm transition-colors"
                >
                  确定
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 重置存档确认框 */}
        {showResetConfirm && (
          <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="w-full max-w-[290px] bg-[#FCF8F0] border-2 border-[#C8A882] rounded-2xl p-5 shadow-2xl flex flex-col space-y-4 text-[#3E2F20]">
              <h3 className="font-bold text-base text-[#8B5A2B]">重置游戏存档</h3>
              <p className="text-xs leading-relaxed text-[#5A4634]">
                确定要清除当前的进度并重新开始穿越之旅吗？
              </p>
              <div className="flex items-center justify-end space-x-2.5 pt-2 border-t border-[#E6DFCE]">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-1.5 rounded-xl bg-[#EAE2D2] hover:bg-[#DFD5C0] text-[#5A4634] text-sm font-medium transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={confirmResetGame}
                  className="px-4 py-1.5 rounded-xl bg-[#C0392B] hover:bg-[#A93226] text-white text-sm font-bold shadow-sm transition-colors"
                >
                  重置
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
