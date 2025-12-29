#!/usr/bin/env python3
"""
Script test logic ensemble mới với AK detection
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from src.model.ensemble_model import EnsembleModel
import json

def test_ensemble_ak_logic():
    """Test logic AK detection"""
    print("🚀 Testing Ensemble AK Logic...")
    
    try:
        # Initialize ensemble model
        ensemble = EnsembleModel()
        
        # Test với một ảnh sample
        test_image = "images/upload/0452287c-dfcb-4486-8608-dcdc5396688e_bcc.jpeg"
        
        if os.path.exists(test_image):
            print(f"🔄 Testing with image: {test_image}")
            result = ensemble.predict_ensemble(test_image)
            
            print("\n📊 Kết quả test:")
            print(f"✅ Diagnosis: {result.get('diagnosis', 'N/A')}")
            print(f"✅ Confidence: {result.get('confidence', 'N/A')}%")
            print(f"✅ Winning Model: {result.get('winning_model_display', 'N/A')}")
            print(f"✅ Voting Strategy: {result.get('voting_strategy', 'N/A')}")
            print(f"✅ Models Count: {result.get('models_count', 'N/A')}")
            
            if 'individualResults' in result:
                print("\n🔍 Individual Results:")
                for model, res in result['individualResults'].items():
                    print(f"  {model}: {res.get('diagnosis', 'N/A')} ({res.get('confidence', 'N/A')}%)")
            
            if 'votingDetails' in result:
                print(f"\n🗳️ Voting Details:")
                print(f"  Final Decision: {result['votingDetails'].get('final_decision_reason', 'N/A')}")
            
            # Kiểm tra logic AK
            ak_detected = any(
                'Actinic Keratosis' in res.get('diagnosis', '') or 'AK' in res.get('diagnosis', '')
                for res in result.get('individualResults', {}).values()
            )
            print(f"\n🎯 AK Detection Status: {'✅ AK Detected' if ak_detected else '❌ No AK'}")
            
        else:
            print(f"❌ Test image not found: {test_image}")
            print("📁 Available images:")
            upload_dir = "images/upload"
            if os.path.exists(upload_dir):
                for f in os.listdir(upload_dir)[:5]:
                    if f.endswith(('.jpg', '.jpeg', '.png')):
                        print(f"  - {f}")
        
    except Exception as e:
        print(f"❌ Error during test: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_ensemble_ak_logic()
