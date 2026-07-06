const axios = require("axios");
const Store = require("electron-store");
const { machineIdSync } = require("node-machine-id");

const store = new Store();

const API =
"https://usb-port-tool-production.up.railway.app";

async function activate() {

  const license =
    document.getElementById("license").value;

  const hwid =
    machineIdSync();

  try {

    const res =
      await axios.post(
        API + "/verify-license",
        {
          license_key: license,
          hwid: hwid
        }
      );

    if (res.data.success) {

      store.set("license", license);

      document.getElementById("result")
      .innerText = "Activated";

    } else {

      document.getElementById("result")
      .innerText = res.data.message;

    }

  } catch (e) {

    document.getElementById("result")
    .innerText = "Server Error";

  }

}