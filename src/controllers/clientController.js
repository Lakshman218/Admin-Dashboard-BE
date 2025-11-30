import * as clientService from "../services/clientService.js";

export const getClients = async(req, res) => {
  try {
    const clients = await clientService.getClients()
    res.status(200).json(clients)
  } catch (error) {
    console.error("error fetching clients", error)
    res.status(500).json({error: "error fetching clients"})
  }
}

export const createClient = async(req, res) => {
  try {
    const clientData = req.body
    const newClient = await clientService.createClient(clientData)
    res.status(200).json(newClient)
  } catch (error) {
    console.error("error creating clients", error)
    res.status(500).json({error: "error creating clients"})
  }
}

export const updateClient = async(req, res) => {
  try {
    const clientId = req.params.id
    const clientData = req.body
    const updatedClient = await clientService.updateClient(clientId, clientData)
    if(!updatedClient) {
      res.status(404).json({error: "client not found"})
      return
    }
    res.status(200).json(updatedClient)
  } catch (error) {
    console.error("error updating clients", error)
    res.status(500).json({error: "error updating clients"})
  }
}

export const deleteClient = async(req, res) => {
  try {
    const clientId = req.params.id
    const deleted = await clientService.deleteClient(clientId)
    if(!deleted) {
      res.status(404).json({error: "client not found"})
      return
    }
    res.status(200).json({message: "client deleted"})
  } catch (error) {
    console.error("error deleting clients", error)
    res.status(500).json({error: "error deleting clients"})
  }
}

export const searchClients = async(req, res) => {
  try {
    const searchTearm = req.query;
    const clients = await clientService.searchClients(searchTearm);
    res.status(200).json(clients);
  } catch (error) {
    console.error("error searching clients", error);
    res.status(500).json({ error: "error searching clients" });
  }
};

