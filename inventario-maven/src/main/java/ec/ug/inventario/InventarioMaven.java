package ec.ug.inventario;

/** Ejercicio independiente de PP2; no inicia la API Node. */
public final class InventarioMaven {
  private InventarioMaven() { }
  public static boolean stockBajo(int stock, int umbral) {
    return stock >= 0 && umbral >= 0 && stock <= umbral;
  }
}
