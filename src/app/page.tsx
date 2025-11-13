'use client';

import React, { useState } from 'react';
import QrScanner from './QrScanner';

export default function Home() {
  const [scannedData, setScannedData] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleScanSuccess = (decodedText: string) => {
    setScannedData(decodedText);
    setIsScanning(false); 
    alert(`QRコードを読み取りました: ${decodedText}`);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-3xl font-bold mb-8">QRコードスキャンテスト</h1>
      
      <div className="w-full max-w-xl p-8 bg-white rounded-lg shadow-xl">
        <label htmlFor="qr-input" className="block text-lg font-medium text-gray-700 mb-2">
          認識結果 (自動入力されます):
        </label>
        <input
          id="qr-input"
          type="text"
          value={scannedData}
          readOnly
          placeholder="スキャン待ち..."
          className="w-full p-3 border border-gray-300 rounded-lg text-lg mb-6 bg-gray-50 focus:outline-none"
        />

        <button 
          onClick={() => setIsScanning(true)} 
          disabled={isScanning}
          className={`w-full p-3 text-white font-semibold rounded-lg transition-colors ${
            isScanning ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isScanning ? 'スキャン中...' : 'カメラを起動してスキャン開始'}
        </button>

        {isScanning && (
          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-semibold mb-4 text-center">カメラビュー</h2>
            {/* QrScannerコンポーネントをマウント */}
            <QrScanner onScanSuccess={handleScanSuccess} qrCodeError={(error) => console.error(error)} />
            <p className="text-sm text-gray-500 text-center mt-2">ブラウザでカメラアクセスを許可してください。</p>
          </div>
        )}
      </div>
    </main>
  );
}
