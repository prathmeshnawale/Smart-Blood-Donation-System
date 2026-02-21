from flask import Flask, request, jsonify
from flask_cors import CORS
from web3 import Web3
import json
from face_ai import capture_face, verify_face
from random import randint


app = Flask(__name__)
CORS(app)

# -------------------------
# OTP STORE
# -------------------------
otp_store = {}

@app.route("/send-otp", methods=["POST"])
def send_otp():
    data = request.json
    email = data["email"]

    otp = str(randint(100000, 999999))
    otp_store[email] = otp

    print(f"OTP for {email}: {otp}")  # Demo purpose

    return jsonify({"status": "OTP sent", "otp": otp})


@app.route("/verify-otp", methods=["POST"])
def verify_otp():
    data = request.json
    email = data["email"]
    otp = data["otp"]

    if otp_store.get(email) == otp:
        return jsonify({"status": "OTP verified"})
    return jsonify({"status": "Invalid OTP"}), 400


# -------------------------
# Blockchain Setup
# -------------------------
ganache_url = "http://127.0.0.1:7545"
web3 = Web3(Web3.HTTPProvider(ganache_url))

print("✅ Blockchain connected" if web3.is_connected() else "❌ Blockchain not connected")

with open("../blockchain/build/contracts/Identity.json") as f:
    contract_json = json.load(f)
    contract_abi = contract_json["abi"]

contract_address = "0x404e0f95216089502B54f35A3A7AEc8F22892B98"

contract = web3.eth.contract(address=contract_address, abi=contract_abi)
account = web3.eth.accounts[0]

# -------------------------
# Register
# -------------------------
@app.route("/register", methods=["POST"])
def register():
    data = request.json

    name = data["name"]
    phone = data["phone"]
    age = data["age"]
    address = data["address"]

    capture_face()

    with open("faces/user.jpg", "rb") as f:
        face_hash = web3.keccak(f.read()).hex()

    tx = contract.functions.registerUser(name, face_hash).transact({"from": account})
    web3.eth.wait_for_transaction_receipt(tx)

    return jsonify({"status": "User Registered Successfully"})


@app.route("/face-login", methods=["GET"])
def face_login():
    verify_face()
    return jsonify({"status": "Face Verified"})


if __name__ == "__main__":
    app.run(debug=True)
