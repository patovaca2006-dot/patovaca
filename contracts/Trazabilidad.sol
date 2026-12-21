// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Trazabilidad {

    struct Registro {
        string etapa;
        string ubicacion;
        bytes32 hashDocumento;
        uint256 fecha;
        address responsable;
    }

    mapping(string => Registro[]) private historial;

    event EventoRegistrado(
        string productoId,
        string etapa,
        string ubicacion,
        bytes32 hashDocumento,
        uint256 fecha,
        address responsable
    );

    function registrarEvento(
        string calldata productoId,
        string calldata etapa,
        string calldata ubicacion,
        bytes32 hashDocumento
    ) external {

        require(bytes(productoId).length > 0, "ID de producto obligatorio");
        require(bytes(etapa).length > 0, "Etapa obligatoria");
        require(bytes(ubicacion).length > 0, "Ubicacion obligatoria");
        require(hashDocumento != bytes32(0), "Hash obligatorio");

        historial[productoId].push(
            Registro({
                etapa: etapa,
                ubicacion: ubicacion,
                hashDocumento: hashDocumento,
                fecha: block.timestamp,
                responsable: msg.sender
            })
        );

        emit EventoRegistrado(
            productoId,
            etapa,
            ubicacion,
            hashDocumento,
            block.timestamp,
            msg.sender
        );
    }

    function consultarCantidad(
        string calldata productoId
    ) external view returns (uint256) {
        return historial[productoId].length;
    }

    function consultarRegistro(
        string calldata productoId,
        uint256 indice
    ) external view returns (Registro memory) {
        require(
            indice < historial[productoId].length,
            "Registro inexistente"
        );

        return historial[productoId][indice];
    }
}
