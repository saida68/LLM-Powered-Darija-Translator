package ma.wisd.translatorproject;

import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/translate")
public class TranslatorResource {

    @POST
    @Consumes(MediaType.TEXT_PLAIN)
    @Produces(MediaType.TEXT_PLAIN)

    public String translate(String text) throws Exception {

        if (text == null || text.trim().isEmpty()) {
            return "Empty text!!";
        }

        TranslatorService service = new TranslatorService();
        return service.translate(text);
    }
}