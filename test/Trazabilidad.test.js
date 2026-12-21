const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Trazabilidad POWERTRON", function () {

  let contrato;
  let responsable;

  beforeEach(async function () {
    [responsable] = await ethers.getSigners();

    const Trazabilidad = await ethers.getContractFactory("Trazabilidad");
    contrato = await Trazabilidad.deploy();
    await contrato.waitForDeployment();
  });

  it("Registra y consulta un evento de trazabilidad", async function () {
    const productoId = "CAFE-EC-001";
    const etapa = "Cosecha";
    const ubicacion = "Loja, Ecuador";

    const hashDocumento = ethers.sha256(
      ethers.toUtf8Bytes("Documento de cosecha del lote CAFE-001")
    );

    await expect(
      contrato.registrarEvento(
        productoId,
        etapa,
        ubicacion,
        hashDocumento
      )
    ).to.emit(contrato, "EventoRegistrado");

    expect(await contrato.consultarCantidad(productoId)).to.equal(1);

    const registro = await contrato.consultarRegistro(productoId, 0);

    expect(registro.etapa).to.equal(etapa);
    expect(registro.ubicacion).to.equal(ubicacion);
    expect(registro.hashDocumento).to.equal(hashDocumento);
    expect(registro.responsable).to.equal(responsable.address);
  });

  it("Rechaza un producto sin identificador", async function () {
    const hashDocumento = ethers.sha256(
      ethers.toUtf8Bytes("Documento de prueba")
    );

    await expect(
      contrato.registrarEvento(
        "",
        "Cosecha",
        "Loja, Ecuador",
        hashDocumento
      )
    ).to.be.revertedWith("ID de producto obligatorio");
  });

});
