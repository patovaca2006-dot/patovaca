const { ethers } = require("hardhat");

async function main() {
    console.log("Iniciando despliegue de Trazabilidad...");

    const Trazabilidad = await ethers.getContractFactory("Trazabilidad");

    const contrato = await Trazabilidad.deploy();

    await contrato.waitForDeployment();

    console.log("Contrato desplegado correctamente.");
    console.log("Direccion:", await contrato.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
