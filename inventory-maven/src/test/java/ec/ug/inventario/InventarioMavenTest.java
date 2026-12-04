package ec.ug.inventario;
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
class InventarioMavenTest {
  @Test void incluyeRouterConDosYUmbralTres() { assertTrue(InventarioMaven.stockBajo(2, 3)); }
  @Test void excluyeUmbralInvalido() { assertFalse(InventarioMaven.stockBajo(2, -1)); }
}
