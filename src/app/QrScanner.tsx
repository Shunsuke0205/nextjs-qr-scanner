'use client';

import React, { useEffect, useRef } from 'react';
// Html5QrcodeScanner から Html5Qrcode に変更
import { Html5Qrcode } from 'html5-qrcode'; 

// 読み取り結果を親コンポーネントに渡すための型定義
interface QrScannerProps {
  onScanSuccess: (decodedText: string) => void;
  // Html5Qrcodeを使用する場合、render()を使わないためqrCodeErrorは不要になるが、互換性のため残しておく
  qrCodeError: (errorMessage: string) => void; 
}

const QrScanner: React.FC<QrScannerProps> = ({ onScanSuccess, qrCodeError }) => {
  const scannerRef = useRef(null);
  // Html5Qrcodeインスタンスを保持するためのRef
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null); 

  useEffect(() => {
    let isMounted = true;
    
    // 1. Html5Qrcode インスタンスを作成（DOM IDを指定）
    const html5QrCode = new Html5Qrcode("qr-reader");
    html5QrCodeRef.current = html5QrCode; 

    // 読み取り成功時の処理
    const handleSuccess = (decodedText: string) => {
      if (!isMounted) return;

      onScanSuccess(decodedText);
      // 成功したらカメラを停止
      html5QrCode.stop().catch(error => {
        console.error("Failed to stop scanner on success:", error);
      });
    };

    // 読み取りエラー時の処理
    const handleError = (errorMessage: string) => {
      // ログ出力のみ
      // console.log("QR Code Scan Error:", errorMessage);
    };

    // 2. 利用可能なカメラデバイスを取得し、スキャンを開始
    Html5Qrcode.getCameras().then(devices => {
      if (!isMounted) return;

      if (devices && devices.length) {
        // 最初のカメラ（通常は内蔵カメラ）のIDを使用
        const cameraId = devices[0].id; 

        // start メソッドを使用してスキャンを開始
        html5QrCode.start(
          cameraId,
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText, decodedResult) => handleSuccess(decodedText),
          handleError
        )
        .catch(err => {
            console.error("Failed to start scanning with ID:", cameraId, err);
            qrCodeError(`カメラ起動エラー: ${err.message}`);
        });
      } else {
        console.error("No camera devices found.");
        qrCodeError("カメラデバイスが見つかりませんでした。");
      }
    }).catch(err => {
      console.error("Failed to list camera devices:", err);
      qrCodeError("カメラアクセス権限の取得に失敗しました。");
    });


    // クリーンアップ関数
    return () => {
      isMounted = false;
      if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
        html5QrCodeRef.current.stop().catch(e => {
          // 停止エラーは無視
        });
      }
    };
  }, [onScanSuccess, qrCodeError]);

  return (
    <div ref={scannerRef} id="qr-reader" style={{ width: '300px', margin: '20px auto', border: '1px solid #ddd', padding: '10px' }}>
      {/* カメラの映像がここに表示されます */}
    </div>
  );
};

export default QrScanner;